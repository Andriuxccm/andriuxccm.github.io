import {cursoRama} from '../topics/curso-rama.js';

const course=cursoRama({
  "id": "formas-modulares",
  "title": "Formas modulares y expansiones en q",
  "cover": "complex",
  "subject": "math",
  "tagline": "Simetrías del semiplano, pesos, formas cuspidales y coeficientes aritméticos.",
  "description": "Necesitarás números complejos y series. Empieza moviendo un punto del semiplano y termina extrayendo información aritmética de una expansión. Trabajaremos con el grupo modular completo y peso entero.",
  "lessons": [
    {
      "id": "semiplano",
      "title": "Mover un punto sin salir del semiplano",
      "pregunta": "Si τ=2+i, ¿sigue τ+1 en el semiplano superior?",
      "opciones": [
        "Sí, tiene la misma parte imaginaria positiva.",
        "No, sumar uno lo lleva al eje real."
      ],
      "diagnostico": "Una traslación horizontal conserva la altura sobre el eje real.",
      "idea": "El semiplano superior contiene los números τ=x+iy con y>0. El grupo SL₂(ℤ) consta de matrices enteras con ad−bc=1. Actúa mediante τ↦(aτ+b)/(cτ+d). Dos movimientos fundamentales son T(τ)=τ+1 y S(τ)=−1/τ.",
      "pasos": [
        "Aplica S a 1+i. Multiplica numerador y denominador por 1−i. Obtienes −(1−i)/2=−1/2+i/2.",
        "La parte imaginaria sigue siendo positiva. En general la nueva altura es Im(τ) dividida por el cuadrado del módulo de cτ+d."
      ],
      "practica": "¿Adónde lleva S el punto 2i?",
      "respuesta": "A i/2.",
      "solucion": "−1/(2i)=i/2 porque 1/i=−i.",
      "reto": "Una matriz tiene filas (1,0) y (1,1). ¿Pertenece a SL₂(ℤ)? ¿Adónde lleva i?",
      "modelo": "El determinante es 1. La imagen es i/(i+1)=(1+i)/2. Su parte imaginaria es 1/2.",
      widget: {kind:'graph',xmin:-2,xmax:3,ymin:0,ymax:3,equal:true,grid:1,axes:{xlabel:'parte real',ylabel:'parte imaginaria'},points:[{x:()=>1,y:()=>1,color:'blue',label:'τ'},{x:()=>2,y:()=>1,color:'teal',label:'Tτ'},{x:()=>-.5,y:()=>.5,color:'coral',label:'Sτ'}],label:'El punto uno más i y sus imágenes por traslación e inversión modular.'}
    },
    {
      "id": "peso",
      "actividades": [
        {
          "type": "mcq",
          "title": "Una rotación que fija i",
          "prompt": "Una forma modular f de peso 6 para el grupo completo cumple la ley de transformación usual. La matriz S lleva τ a −1/τ. ¿Qué obliga esa simetría en τ = i?",
          "choices": [
            {
              "t": "f(i) = 0.",
              "ok": true
            },
            {
              "t": "f(i) puede valer cualquier número porque S fija i.",
              "why": "El argumento queda fijo, pero el factor de automorfía es i⁶ = −1."
            },
            {
              "t": "f debe anularse en todo el semiplano.",
              "why": "La condición que se está usando corresponde al punto fijo i. No fuerza ese mismo cálculo en todos los puntos."
            }
          ],
          "explain": "La ley da f(i) = i⁶f(i) = −f(i). De ahí 2f(i) = 0 y, sobre los complejos, f(i) = 0."
        }
      ],
      "title": "Qué cambia cuando cambias de coordenadas",
      "pregunta": "Si una forma de peso k cumple f(τ+1)=f(τ), ¿se deduce que f sea constante?",
      "opciones": [
        "No, puede ser periódica y variar dentro de cada período.",
        "Sí, toda simetría impide la variación."
      ],
      "diagnostico": "La igualdad solo relaciona puntos separados horizontalmente por un entero.",
      "idea": "Para el grupo completo una forma modular de peso k es holomorfa en el semiplano, satisface f((aτ+b)/(cτ+d))=(cτ+d)ᵏf(τ) y es holomorfa en la cúspide. Holomorfa significa complejamente derivable en un entorno de cada punto.",
      "pasos": [
        "Para T se tiene c=0,d=1, de modo que f es periódica de período uno. Para S resulta f(−1/τ)=τᵏf(τ).",
        "El punto i es fijo de S. Si k=6, i⁶=−1 y la igualdad obliga a que f(i)=−f(i), es decir, f(i)=0."
      ],
      "practica": "Para k=4, ¿la transformación S obliga por sí sola a que f(i)=0?",
      "respuesta": "No.",
      "solucion": "i⁴=1 y la igualdad f(i)=f(i) no aporta esa restricción.",
      "reto": "La matriz −I pertenece a SL₂(ℤ) y fija cada punto τ. ¿Puede existir una forma no nula de peso impar para este grupo con la ley de transformación indicada?",
      "modelo": "Aquí c=0,d=−1. Para k impar, f(τ)=−f(τ) en todo punto, así que f es idénticamente cero. Cambiar de grupo o de ley podría cambiar la conclusión."
    },
    {
      "id": "cuspide",
      "title": "Leer el infinito en un disco",
      "pregunta": "Para τ=x+iy, la magnitud de q=exp(2πiτ) es exp(−2πy). ¿Qué ocurre con q cuando y crece sin límite?",
      "opciones": [
        "Se acerca a cero.",
        "Se acerca a infinito."
      ],
      "diagnostico": "El exponente de la magnitud es negativo.",
      "idea": "La periodicidad permite utilizar q=exp(2πiτ). Los puntos τ y τ+1 dan el mismo q. En esta variable la cúspide del infinito corresponde a q=0. Ser holomorfa allí exige una serie con potencias no negativas.",
      "pasos": [
        "Si f=a₀+a₁q+a₂q²+… cerca de q=0, entonces a₀ es el valor en la cúspide. Para el grupo completo, una forma cuspidal es una forma modular cuyo a₀ vale cero.",
        "La expresión q⁻¹+2+q es periódica al verla como función de τ, pero crece al ir hacia la cúspide. No cumple la condición de holomorfía allí."
      ],
      "practica": "Una candidata comienza 7+3q+… y ya se ha probado que es modular. ¿Es cuspidal?",
      "respuesta": "No.",
      "solucion": "La constante vale 7 y se conserva al tender q a cero.",
      "reto": "Una función periódica tiene expansión q+q². ¿Basta la ausencia de término constante para certificar que es una forma cuspidal de peso 12?",
      "modelo": "No. Se ha comprobado el comportamiento en la cúspide y la periodicidad. Todavía hace falta la ley de transformación, en particular para S, además de la holomorfía requerida."
    },
    {
      "id": "eisenstein",
      "title": "Los divisores dentro de los coeficientes",
      "pregunta": "Para calcular la suma de cubos de los divisores de 4, ¿entran tanto 2 como 4?",
      "opciones": [
        "Sí, junto con 1.",
        "Solo entra 2, por ser primo."
      ],
      "diagnostico": "La suma de divisores utiliza todos los divisores positivos.",
      "idea": "Una forma de Eisenstein normalizada de peso 4 tiene expansión E₄=1+240Σₙ≥₁σ₃(n)qⁿ. Aquí σ₃(n) suma d³ sobre los divisores positivos d de n. La identidad conecta simetrías complejas con aritmética entera.",
      "pasos": [
        "Para n=2 los divisores 1 y 2 aportan 1+8=9. El coeficiente de q² es 240×9=2160.",
        "Para n=4 se añaden 1,8,64 para obtener 73. Por ello el coeficiente de q⁴ es 17520. El término constante 1 muestra que E₄ no es cuspidal."
      ],
      calculo: {"answer": 6720},
      "practica": "¿Cuál es el coeficiente de q³ en E₄?",
      "respuesta": "6720.",
      "solucion": "Los divisores 1 y 3 aportan 1+27=28; al multiplicar por 240 sale 6720.",
      "reto": "En una copia de E₄ el coeficiente de q⁶ es 240(1+8+27). ¿Qué falta y cuál es el valor correcto?",
      "modelo": "Falta el divisor 6 y su cubo 216. La suma completa es 252 y el coeficiente correcto es 60480."
    },
    {
      "id": "productos",
      "actividades": [
        {
          "type": "numeric",
          "title": "Lee un coeficiente de producto",
          "prompt": "Dos expansiones comienzan f = 2 + 3q + 5q² + … y g = 1 − q + 4q² + …. ¿Cuál es el coeficiente de q² en fg?",
          "answer": 10,
          "wrong": [
            {
              "v": 13,
              "why": "Falta el producto de los dos términos lineales, que aporta −3."
            },
            {
              "v": 20,
              "why": "Multiplicar los coeficientes cuadráticos entre sí contribuye a q⁴, no a q²."
            }
          ],
          "hint": "Agrupa todas las parejas de grados que sumen dos.",
          "explain": "Los grados (0,2), (1,1) y (2,0) dan 2·4, 3·(−1) y 5·1. Sumando 8−3+5 sale 10."
        }
      ],
      "title": "Crear formas de otro peso",
      "pregunta": "Si f y g tienen pesos 4 y 6 para el grupo completo, ¿qué peso tiene el producto fg?",
      "opciones": [
        "10.",
        "24."
      ],
      "diagnostico": "Las potencias de cτ+d se multiplican y por eso sus exponentes se suman.",
      "idea": "El producto de dos formas modulares conserva la holomorfía y suma los pesos. Sus expansiones se multiplican como series. Las sumas o diferencias de formas del mismo peso conservan ese peso.",
      "pasos": [
        "E₄³ y E₆² tienen ambas peso 12 y término constante 1. Su diferencia cancela la constante. En el grupo completo esto da una forma cuspidal.",
        "Como E₄=1+240q+… y E₆=1−504q+…, el término lineal de E₄³ es 720q y el de E₆² es −1008q. La diferencia empieza 1728q. Dividir por 1728 da la forma Δ, que empieza por q."
      ],
      "practica": "¿Puede ser idénticamente cero la diferencia E₄³−E₆²?",
      "respuesta": "No.",
      "solucion": "Su coeficiente de q es 1728, distinto de cero. Compartir término constante no hace iguales a dos formas.",
      "reto": "La expansión de Δ empieza q−24q²+… y E₄ empieza 1+240q+…. ¿Qué peso, término constante y coeficiente de q² tiene ΔE₄?",
      "modelo": "El peso es 12+4=16. La constante es cero. Para q² contribuyen q·240q y (−24q²)·1, cuya suma es 216q²."
    }
  ]
});

course.examen.push(
{
  "leccion": "productos",
  "pregunta": "Una forma f tiene expansión 2+3q+5q²+… y otra g tiene 1−q+4q²+…. ¿Cuál es el coeficiente de q² en el producto?",
  "solucion": "Las contribuciones proceden de grados (0,2), (1,1) y (2,0): 2×4+3×(−1)+5×1=10.",
  "variante": "Cálculo",
  "respuesta": 10,
  "tol": 1e-06
},
{
  "leccion": "peso",
  "pregunta": "Una función holomorfa en el semiplano es constante e igual a 1. ¿Cumple la ley modular de peso cuatro para el grupo completo?",
  "solucion": "La traslación sí la deja fija. Para la inversión se requeriría 1=τ⁴ para todo τ. Por ejemplo, τ=2i tiene cuarta potencia 16. Falla la ley de peso cuatro.",
  "variante": "Justificación"
}
);
export default course;
