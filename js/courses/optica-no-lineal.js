import {actividadesFisicas} from '../topics/actividades-modelos-fisicos.js';
import {cursoRama} from '../topics/curso-rama.js';
import {figuraFisicaEspecializada} from '../topics/figura-fisica-especializada.js';

export default cursoRama({
  "id": "optica-no-lineal",
  "title": "Óptica no lineal",
  "subject": "physics",
  "cover": "light",
  "tagline": "Duplicación de frecuencia, coincidencia de fase e índices que dependen de la intensidad.",
  "description": "Sigue una onda dentro de un material cuya polarización deja de ser proporcional al campo. Calcula qué color puede salir, cuándo se acumulan las amplitudes y qué inferencias permite una medición de potencia.",
  "stage": "Física avanzada",
  "level": "Avanzado",
  "lessons": [
    {
      "id": "respuesta",
      "actividades": actividadesFisicas["optica-no-lineal"]["respuesta"],
      "title": "Una oscilación engendra otra",
      "idea": "El campo eléctrico E desplaza ligeramente las cargas de un medio. Su respuesta colectiva se llama polarización P. En un modelo escalar, P=ε₀(χ₁E+χ₂E²+χ₃E³+…). Las χ indican cuánto pesa cada orden. La aproximación lineal retiene únicamente el primero.",
      "pregunta": "Compara una onda sinusoidal con su cuadrado en la figura. ¿Cuántas oscilaciones del cuadrado ves en un período de la onda original?",
      "opciones": [
        "Dos.",
        "Una."
      ],
      "diagnostico": "El máximo positivo y el mínimo negativo de la onda original dan ambos un máximo al elevar al cuadrado.",
      "pasos": [
        "Para E=E₀ cos(ωt), la identidad cos²(ωt)=[1+cos(2ωt)]/2 muestra una contribución constante y otra al doble de frecuencia si existe respuesta cuadrática.",
        "Si la frecuencia es 250 THz, esa polarización oscila también a 500 THz. La simetría del medio, la propagación y las pérdidas influyen en cuánta luz nueva sale efectivamente."
      ],
      "practica": "Una respuesta puramente lineal recibe una onda monocromática débil de 180 THz. ¿Genera por sí sola el segundo armónico en el medio estacionario?",
      "respuesta": "No.",
      "solucion": "Al multiplicar la onda por una constante se conserva su frecuencia.",
      "reto": "Un material produce una señal a 600 THz cuando recibe luz monocromática de 300 THz. ¿La observación aislada determina el valor numérico de χ₂?",
      "modelo": "No. La frecuencia concuerda con segundo armónico. Para deducir la susceptibilidad hacen falta, entre otros datos, intensidad incidente, longitud de interacción, geometría, pérdidas y coincidencia de fase.",
      "widget": figuraFisicaEspecializada("optica-no-lineal")
    },
    {
      "id": "energia",
      "actividades": actividadesFisicas["optica-no-lineal"]["energia"],
      "title": "Contar fotones de dos colores",
      "idea": "La energía por fotón es hν. En proceso de segundo armónico dos cuantos de frecuencia ν aportan la energía de un cuanto de frecuencia 2ν. En el vacío la longitud de onda λ=c/ν se divide por dos.",
      "pregunta": "Si dos fotones de igual frecuencia se convierten en uno a frecuencia doble, ¿se duplica la potencia total en una conversión ideal?",
      "opciones": [
        "No. Un fotón de salida lleva la energía de dos de entrada.",
        "Sí, porque cada fotón final tiene energía doble."
      ],
      "diagnostico": "Además de la energía por fotón cambia el número de fotones.",
      "pasos": [
        "Una entrada de 1064 nm puede producir 532 nm en el vacío. Si se convierten 80 fotones fundamentales, se generan 40 del segundo armónico.",
        "Para cien fotones incidentes idénticos, esa conversión deja veinte fundamentales y cuarenta armónicos. El balance vale 20hν+40·2hν=100hν."
      ],
      calculo: {"answer": 84},
      "practica": "Entran 120 fotones fundamentales y salen 18 armónicos sin absorción ni otros procesos. ¿Cuántos fundamentales salen?",
      "respuesta": "84.",
      "solucion": "Se han consumido 36 fundamentales para formar 18 armónicos.",
      "reto": "Se miden 2 mW salientes en el segundo armónico y 3 mW en el fundamental. Sin pérdidas ni otras entradas, ¿qué fracción de la potencia incidente se convirtió? ¿Hay más fotones armónicos que fundamentales a la salida?",
      "modelo": "La potencia de entrada era 5 mW y la fracción convertida es 2/5. El flujo de fotones armónicos es proporcional a 2/(2hν), frente a 3/(hν) para los fundamentales: hay un tercio del flujo fundamental."
    },
    {
      "id": "fase",
      "title": "Pequeñas emisiones pueden cancelarse",
      "idea": "La polarización que genera el segundo armónico avanza con fase espacial 2k₁z, mientras el campo armónico libre avanza con k₂z. Aquí k es número de onda en radianes por metro. El desajuste Δk=k₂−2k₁ acumula una fase relativa ΔkL en longitud L.",
      "pregunta": "Dos tramos de un cristal emiten ondas de igual amplitud al segundo armónico. Si llegan con fases opuestas, ¿qué amplitud conjunta se obtiene en ese modo?",
      "opciones": [
        "Cero en el caso ideal.",
        "El doble de cada amplitud."
      ],
      "diagnostico": "Se suman amplitudes con su fase antes de calcular intensidad.",
      "pasos": [
        "Para Δk=1000 rad/m, en L=π/1000 m≈3,14 mm las contribuciones locales de sus extremos quedan desfasadas π. Esta distancia es la longitud de coherencia.",
        "Una diferencia de π entre extremos no anula toda la emisión de un cristal continuo. Con fuente uniforme y bombeo constante, la primera cancelación completa ocurre a 2π de fase relativa, tras dos longitudes de coherencia."
      ],
      "practica": "Si el módulo del desajuste se duplica, ¿qué sucede con la longitud de coherencia?",
      "respuesta": "Se reduce a la mitad.",
      "solucion": "L de coherencia es π dividido entre el módulo de Δk.",
      "reto": "Un cristal uniforme produce menos potencia armónica con 8 mm que con 4 mm, pese a no mostrar pérdidas apreciables. ¿Es incompatible con la generación distribuida?",
      "modelo": "No. Las contribuciones son coherentes y pueden cancelarse parcialmente al aumentar la longitud si hay desajuste. Se puede contrastar variando la longitud o el desajuste y observando la modulación."
    },
    {
      "id": "kerr",
      "actividades": actividadesFisicas["optica-no-lineal"]["kerr"],
      "title": "Una fase que sigue al pulso",
      "idea": "El efecto Kerr óptico introduce un cambio de índice Δn=n₂I. La fase adicional acumulada en longitud L es aproximadamente Δφ=(2π/λ₀)ΔnL. λ₀ es la longitud de onda de vacío. Esta estimación supone intensidad uniforme a lo largo de L.",
      "pregunta": "Un material ideal tiene n=n₀+n₂I y n₂ positivo. ¿Qué parte de un pulso con intensidad variable adquiere mayor índice instantáneo?",
      "opciones": [
        "La de mayor intensidad.",
        "La de menor intensidad."
      ],
      "diagnostico": "El cambio de índice es proporcional a I y el coeficiente es positivo.",
      "pasos": [
        "Si Δn=10⁻⁵, L=0,05 m y λ₀=10⁻⁶ m, el exceso de camino óptico ΔnL es 5×10⁻⁷ m, media longitud de onda.",
        "La fase adicional es entonces π radianes. Si la intensidad cambia durante el pulso, ese retardo de fase también cambia con el tiempo y puede modificar su espectro."
      ],
      "practica": "Con el mismo material, longitud y λ₀, ¿qué pasa con la fase adicional si se reduce la intensidad a un tercio?",
      "respuesta": "Se reduce a un tercio.",
      "solucion": "Dentro del modelo Kerr, tanto Δn como Δφ son lineales en la intensidad.",
      "reto": "Dos haces tienen la misma potencia y perfiles uniformes, pero uno ocupa la mitad del área del otro. En el mismo cristal sin pérdidas, ¿adquieren igual fase Kerr tras idéntico recorrido?",
      "modelo": "No. El de menor área tiene doble intensidad y adquiere doble fase adicional dentro del régimen descrito."
    },
    {
      "id": "diagnostico",
      "title": "Separar conversión, pérdidas y fuente",
      "idea": "En condiciones fijas de longitud, fase, polarización y área, una conversión débil de segundo armónico predice P₂ proporcional a P₁². A potencias altas, la aproximación de bombeo constante puede fallar.",
      "pregunta": "En la aproximación de bombeo no agotado, el campo del segundo armónico es proporcional al cuadrado del campo fundamental. ¿Cómo escala su intensidad con la intensidad fundamental?",
      "opciones": [
        "Como el cuadrado de la intensidad fundamental.",
        "En proporción directa."
      ],
      "diagnostico": "La intensidad es proporcional al cuadrado del módulo del campo.",
      "pasos": [
        "Si 1 mW de entrada genera 2 µW y la entrada pasa a 3 mW, se predicen 18 µW. El factor 9 proviene de elevar al cuadrado la razón entre entradas.",
        "Si el detector registra además un fondo fijo de 1 µW, sus lecturas totales serían 3 y 19 µW. Restar el fondo antes de comparar evita confundir la respuesta del detector con la del material."
      ],
      "practica": "Con fondo conocido de 2 µW, las lecturas son 6 y 18 µW cuando se duplica la entrada. ¿Concuerdan las señales netas con una ley cuadrática?",
      "respuesta": "Sí.",
      "solucion": "Las señales netas son 4 y 16 µW, factor cuatro.",
      "reto": "Un informe observa que al duplicar P₁ se triplica la señal del detector. ¿Demuestra esa única razón que ha fallado la ley cuadrática de conversión débil?",
      "modelo": "No. Por ejemplo, una señal neta de 2 que pasa a 8 sobre un fondo de 1 da lecturas 3 y 9. También se deben controlar el régimen del detector, el área iluminada y otros cambios experimentales."
    }
  ]
});
