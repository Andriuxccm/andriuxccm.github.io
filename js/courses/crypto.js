const r = String.raw;

// English letter frequencies (%), A–Z
const ENG = [8.2, 1.5, 2.8, 4.3, 12.7, 2.2, 2.0, 6.1, 7.0, 0.15, 0.77, 4.0, 2.4, 6.7, 7.5, 1.9, 0.095, 6.0, 6.3, 9.1, 2.8, 0.98, 2.4, 0.15, 2.0, 0.074];
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const shift = (txt, k) => txt.replace(/[A-Z]/g, (ch) => ABC[(ABC.indexOf(ch) + k + 26) % 26]);
const PLAIN = "LA CRIPTOGRAFÍA ES EL ARTE DE ESCRIBIR MENSAJES SECRETOS QUE SÓLO EL LECTOR DESTINADO PUEDE ENTENDER DURANTE MILES DE AÑOS GENERALES, ESPÍAS Y AMANTES HAN OCULTO SUS PALABRAS DETRÁS DE SIMPLES CAMBIOS Y SUSTITUCIONES, PERO CADA IDIOMA DEJA HUELLAS EN LA FORMA EN QUE SE UTILIZAN SUS LETRAS Y UN PACIENTE ROMPER CÓDIGOS PUEDE CONTAR QUE REVELEN EL MENSAJE OCULTO";
const KEY = 7;
const CIPHER = shift(PLAIN, KEY);
const CFREQ = (() => {
  const c = Array(26).fill(0);
  let n = 0;
  for (const ch of CIPHER) if (ch >= 'A' && ch <= 'Z') c[ABC.indexOf(ch)]++, n++;
  return c.map((v) => (100 * v) / n);
})();

// a paint "mixture" drawn as a pie of its ingredients
const pie = (s, cx, cy, rad, colors) => {
  if (colors.length === 1) return [s('circle', { cx, cy, r: rad, fill: `var(--${colors[0]})`, stroke: 'var(--ink)', 'stroke-width': 2 })];
  const els = colors.map((c, i) => {
    const a0 = (i / colors.length) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / colors.length) * 2 * Math.PI - Math.PI / 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    return s('path', { d: `M${cx} ${cy} L${cx + rad * Math.cos(a0)} ${cy + rad * Math.sin(a0)} A${rad} ${rad} 0 ${large} 1 ${cx + rad * Math.cos(a1)} ${cy + rad * Math.sin(a1)} Z`, fill: `var(--${c})` });
  });
  els.push(s('circle', { cx, cy, r: rad, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }));
  return els;
};

// modular exponentiation for small numbers
const powmod = (b, e, m) => { let r = 1; b %= m; while (e > 0) { if (e & 1) r = (r * b) % m; b = (b * b) % m; e >>= 1; } return r; };

// a compact SHA-256 (for the avalanche demo), returning the 32 bytes of the hash
function sha256(text) {
  const K = [];
  const isPrime = (n) => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
  for (let n = 2, c = 0; c < 64; n++) if (isPrime(n)) { K.push((Math.cbrt(n) % 1) * 2 ** 32 | 0); c++; }
  const H = [];
  for (let n = 2, c = 0; c < 8; n++) if (isPrime(n)) { H.push((Math.sqrt(n) % 1) * 2 ** 32 | 0); c++; }
  const bytes = [...new TextEncoder().encode(text)], L = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  for (let i = 7; i >= 0; i--) bytes.push(i >= 4 ? 0 : (L >>> (i * 8)) & 255);
  const r = (x, n) => (x >>> n) | (x << (32 - n));
  for (let o = 0; o < bytes.length; o += 64) {
    const w = [];
    for (let i = 0; i < 16; i++) w[i] = (bytes[o + 4 * i] << 24) | (bytes[o + 4 * i + 1] << 16) | (bytes[o + 4 * i + 2] << 8) | bytes[o + 4 * i + 3];
    for (let i = 16; i < 64; i++) {
      const s0 = r(w[i - 15], 7) ^ r(w[i - 15], 18) ^ (w[i - 15] >>> 3), s1 = r(w[i - 2], 17) ^ r(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const t1 = (h + (r(e, 6) ^ r(e, 11) ^ r(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
      const t2 = ((r(a, 2) ^ r(a, 13) ^ r(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
      [h, g, f, e, d, c, b, a] = [g, f, e, (d + t1) | 0, c, b, a, (t1 + t2) | 0];
    }
    H.forEach((v, i) => (H[i] = (v + [a, b, c, d, e, f, g, h][i]) | 0));
  }
  return H.flatMap((v) => [(v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255]);
}
const AVALANCHE = ["Paga a Bob £100", "Paga a Bob £ 900", "Paga a Bob £100.", "pagarle a Bob £ 100", "Pague a Rob £ 100", "Paga a Bob £100"];
const avalancheBits = (m) => sha256(m).flatMap((b) => Array.from({ length: 8 }, (_, i) => (b >> (7 - i)) & 1));

// a 23-hour clock: position of the number v (0 at the top, clockwise)
const clock23 = (v, rad = 1) => [rad * Math.sin((2 * Math.PI * v) / 23), rad * Math.cos((2 * Math.PI * v) / 23)];

export default {
  id: 'crypto',
  subject: 'math',
  title: "Criptografía",
  level: "Intermedio",
  cover: 'crypto',
  tagline: "Descifre cifrados con estadísticas y luego cree códigos que ni siquiera las computadoras puedan descifrar.",
  description: r`Durante la mayor parte de la historia, los códigos secretos se descifraban mediante un conteo inteligente. Descifre un cifrado con frecuencias de letras, vea por qué el cifrado Vigenère resistió durante siglos, conozca la libreta de un solo uso (probablemente irrompible), descubra cómo dos extraños pueden ponerse de acuerdo sobre una clave secreta mientras todos escuchan y cree RSA, el sistema de clave pública detrás de las firmas digitales y los sitios web seguros.`,
  prereq: "Teoría de números",
  chapters: [
    {
      title: "Cifrados clásicos",
      summary: "Códigos y cómo caen.",
      lessons: [
        {
          id: 'frequency',
          title: "Análisis de frecuencia",
          summary: "Las letras dejan huellas",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              title: "Las letras no son iguales",
              body: r`En el texto en inglés, la letra E constituye aproximadamente el 13% de todas las letras, la T aproximadamente el 9% y la A, O, I y N aproximadamente el 7-8% cada una. Q, J, X y Z son raros. Un cifrado por desplazamiento (César) o cualquier sustitución letra por letra mantiene estas proporciones: las letras cambian de nombre, pero el **patrón** de frecuencias sobrevive.

El erudito árabe **al-Kindi** describió este ataque en el siglo IX, siendo el primer trabajo conocido sobre descifrado de códigos.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Romper el cambio",
              prompt: r`Se cifró un mensaje adelantando cada letra una cantidad desconocida. Las barras de coral muestran las frecuencias de sus letras, desplazadas hacia atrás según su suposición. Los contornos muestran un inglés normal. Alineelos para leer el mensaje.`,
              widget: {
                kind: 'graph', xmin: -0.7, xmax: 25.7, ymin: -2.2, ymax: 16, grid: false, axes: false, height: 280,
                params: { k: { min: 0, max: 25, step: 1, value: 0, label: "retroceder por", color: 'coral', format: (v) => `${v}` } },
                extra: ({ plot, p, s }) => {
                  const els = [s('line', { x1: plot.X(-0.6), x2: plot.X(25.6), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink-3)', 'stroke-width': 1.5 })];
                  const w = (plot.X(1) - plot.X(0)) * 0.36;
                  for (let i = 0; i < 26; i++) {
                    const c = CFREQ[(i + p.k) % 26];
                    els.push(s('rect', { x: plot.X(i) - w, y: plot.Y(c), width: 2 * w, height: plot.Y(0) - plot.Y(c), rx: 2, class: 'fl-coral', opacity: 0.85 }));
                    els.push(s('rect', { x: plot.X(i) - w, y: plot.Y(ENG[i]), width: 2 * w, height: plot.Y(0) - plot.Y(ENG[i]), rx: 2, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 1.5 }));
                    els.push(s('text', { x: plot.X(i), y: plot.Y(-1.4), class: 'tick', 'text-anchor': 'middle', text: ABC[i] }));
                  }
                  return els;
                },
                readout: (p) => `\`${shift(CIPHER, -p.k).slice(0, 44)}…\``,
                goal: (p) => p.k === KEY,
                hint: "Busca la barra de coral más alta (probablemente E) y deslícela sobre el contorno más alto.",
                solution: { k: KEY },
              },
              explain: r`La clave era un desplazamiento de **7**: la letra más común del texto cifrado era L, que es E desplazada en 7. Con las frecuencias, no es necesario probar todas las claves. Incluso un cifrado de sustitución general, con claves posibles $26! \approx 4 \times 10^{26}$, cae en este tipo de conteo más algunas conjeturas.`,
            },
            {
              type: 'mcq',
              title: "Casos difíciles",
              prompt: r`¿Cuándo funciona **peor** el análisis de frecuencia?`,
              choices: [
                { t: "En mensajes muy cortos, donde el número de letras es demasiado pequeño para mostrar el patrón habitual.", ok: true },
                { t: "En mensajes muy largos", why: "Los mensajes largos son los más fáciles: las frecuencias se acercan a los valores típicos." },
                { t: "Cuando el mensaje está en inglés.", why: "Cada idioma tiene sus propias frecuencias de letras características y las del inglés son bien conocidas." },
              ],
              explain: r`Las estadísticas necesitan datos. Un mensaje de 10 letras puede no contener ninguna E. Los escritores incluso han escrito novelas enteras sin la letra E (*La Disparition*, de Georges Perec, 1969), aunque los mensajes secretos reales rara vez llegan tan lejos.`,
            },
            {
              type: 'numeric',
              title: "Fuerza bruta",
              prompt: r`Un cifrado César desplaza cada letra en la misma cantidad. ¿Cuántos turnos diferentes vale la pena probar (excluyendo un turno de 0)?`,
              answer: 25,
              wrong: [{ v: 26, why: "Un desplazamiento de 26 devuelve cada letra a sí misma, lo mismo que ningún desplazamiento." }],
              explain: r`Sólo 25: un atacante puede probarlos todos en segundos. Un cifrado de sustitución general (cualquier letra por cualquier letra) tiene claves $26! \approx 4 \times 10^{26}$, demasiadas para intentarlo, pero el análisis de frecuencia lo descifra de todos modos.`,
            },
            {
              type: 'numeric',
              title: "E esperadas",
              prompt: r`Aproximadamente el 12,7 % de las letras del texto en inglés son E. En un pasaje de 1000 letras, ¿cuántas E esperarías?`,
              answer: 127,
              explain: r`$1000 \times 0.127 \approx 127$. En un cifrado César, la letra de texto cifrado más común es muy probablemente la E disfrazada.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El primer descifrador de códigos",
              prompt: r`El análisis de frecuencia se describió por primera vez en el siglo IX. ¿Por quién?`,
              choices: [
                { t: "Al-Kindi, un erudito en la Casa de la Sabiduría de Bagdad", ok: true },
                { t: "Julio César", why: "César utilizó un cifrado por desplazamiento; no descifraba cifras contando letras." },
                { t: 'Alan Turing', why: "Turing trabajó en Enigma en la década de 1940, más de mil años después." },
              ],
              explain: r`El *Manuscrito sobre el descifrado de mensajes criptográficos* de Abu Yusuf al-Kindi explica cómo contar las frecuencias de las letras en un texto cifrado y compararlas con el idioma. Hizo que los cifrados de sustitución simples quedaran obsoletos para cualquiera que conociera el truco.`,
            },
          ],
          recap: [
            "Cada idioma tiene un patrón de frecuencia de letras característico.",
            "Los cifrados de sustitución conservan este patrón, por lo que contar letras los rompe.",
            "El análisis de frecuencia necesita suficiente texto para funcionar.",
          ],
        },
        {
          id: 'vigenere',
          title: "El cifrado Vigenère",
          summary: "El cifrado \"indescifrable\"",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Muchos turnos a la vez",
              body: r`Para anular el análisis de frecuencia, utilice **cambios diferentes** para letras diferentes. Elige una palabra clave, diga **CLAVE** y repítala a lo largo del mensaje. Cada letra clave da un desplazamiento (A = 0, B = 1,…, K = 10, E = 4, Y = 24):

| Texto sin formato | A | T | T | A | C | K |
|---|---|---|---|---|---|---|
| clave | K | E | Y | K | E | Y |
| Texto cifrado | K | X | R | K | G | I |

Las dos T se cifran con letras diferentes, al igual que las dos A. Descrito por Giovan Battista Bellaso en 1553 (pero luego atribuido a Blaise de Vigenère), se llamó *le chiffre indéchiffrable*: la cifra indescifrable.`,
            },
            {
              type: 'mcq',
              title: "Cifrar una carta",
              prompt: r`Con la letra clave **C** (cambio 2), ¿en qué se convierte la letra de texto plano **H**?`,
              cols: 4,
              choices: [
                { t: 'J', ok: true },
                { t: 'F', why: "Eso retrocede. El cifrado avanza: H + 2." },
                { t: 'K', why: "C es el turno 2 (A = 0), no 3." },
                { t: 'I', why: "Desplazamiento en 2: H → I → J." },
              ],
              explain: r`H es la letra 7; $7 + 2 = 9$, que es **J**.`,
            },
            {
              type: 'numeric',
              title: "¿Cuántas llaves?",
              prompt: r`¿Cuántas palabras clave diferentes de 5 letras hay (cualquier letra, se permiten repeticiones)?`,
              answer: 26 ** 5,
              tol: 0,
              relTol: 0.001,
              wrong: [{ v: 130, why: r`Ese es $26 \times 5$. Cada una de las 5 letras tiene 26 opciones de forma independiente: $26^5$.` }],
              explain: r`$26^5 = 11{,}881{,}376$: casi 12 millones de claves. Parece mucho trabajo manual, pero la verdadera debilidad no es la cantidad de claves.`,
            },
            {
              type: 'numeric',
              title: "Patrones repetidos",
              prompt: r`En un texto cifrado de Vigenère, el mismo bloque de tres letras aparece en posiciones separadas por 12 y 18 letras. Las repeticiones normalmente provienen del mismo texto sin formato alineado con la misma parte de la clave. ¿Cuál es la longitud de clave más probable?`,
              unit: "letras",
              answer: 6,
              wrong: [{ v: 30, why: r`La longitud de la clave divide los espacios; no es su suma.` }, { v: 36, why: r`Busca un **factor** común de 12 y 18, no un múltiplo.` }],
              explain: r`La longitud de la clave debería dividir ambos espacios, así que pruebe con $\gcd(12, 18) = 6$ (o un factor de ella). Este es el **método de Kasiski** (1863). Una vez conocida la longitud de la clave, cada sexta letra es un simple desplazamiento de César, descifrado mediante análisis de frecuencia.`,
            },
            {
              type: 'interactive',
              title: "Encuentra la longitud de la clave",
              body: r`Este texto cifrado de Vigenère repite el bloque **FHX** tres veces. Cuando el mismo texto sin formato se encuentra con la misma parte de la clave, proporciona el mismo texto cifrado, por lo que la longitud de la clave debe dividir los espacios entre repeticiones. Colorea las letras según su posición en la clave y encuentra la longitud de clave **más larga** (hasta 10) que coloque las tres repeticiones en la misma columna.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 43, ymin: 0, ymax: 3, grid: false, axes: false, maxWidth: 640, height: 150,
                params: { L: { min: 1, max: 10, step: 1, value: 3, label: "longitud de la clave", color: 'violet' } },
                extra: ({ plot, p, s }) => { const C = 'FHXZGNKVEEHUFHXOULEZMNWIURWZEAGNFHXKMYULSAG', cols = ['blue', 'coral', 'teal', 'violet', 'amber', 'pink', 'success', 'ink', 'muted', 'blue']; const out = []; for (let i = 0; i < C.length; i++) out.push(s('text', { x: plot.X(i + 0.5), y: plot.Y(1.5) + 6, 'text-anchor': 'middle', style: 'font-family:var(--font-mono);font-weight:700;font-size:max(calc(15px * var(--fs, 1)), var(--fmin, 0px))', fill: `var(--${cols[i % p.L]})`, text: C[i] }), s('text', { x: plot.X(i + 0.5), y: plot.Y(0.6) + 4, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(9px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-3)', text: String((i % p.L) + 1) })); for (const j of [0, 12, 32]) out.push(s('line', { x1: plot.X(j + 0.1), x2: plot.X(j + 2.9), y1: plot.Y(2.3), y2: plot.Y(2.3), stroke: 'var(--ink)', 'stroke-width': 3 })); return out; },
                readout: (p) => `las repeticiones comienzan en las letras 1, 13 y 33 · posiciones clave **${[0, 12, 32].map((j) => (j % p.L) + 1).join(', ')}**`,
                goal: (p) => p.L === 4,
                hint: "Los espacios son 12 y 20. ¿Qué números dividen a ambos?",
                solution: { L: 4 },
              },
              explain: r`Los espacios 12 y 20 son múltiplos de 1, 2 y 4, y 4 es el mayor. La clave en realidad tiene 4 letras (es MATEMÁTICAS; el texto sin formato es EL SOL SALÓ EN LAS COLINAS Y LOS PÁJAROS CANTARON AL COMENZAR EL DÍA). Una vez conocida la longitud, cada columna es simplemente un cifrado César, descifrado mediante análisis de frecuencia. Este es el método de Kasiski de 1863.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "La grieta",
              prompt: r`Una vez que sabes que la palabra clave tiene 5 letras, ¿cómo puedes dividir un mensaje largo de Vigenère?`,
              choices: [
                { t: "Divídalo en 5 grupos (cada 5 letras); cada grupo es un cifrado de desplazamiento simple, al igual que el análisis de frecuencia en cada", ok: true },
                { t: "Prueba los 12 millones de claves a mano", why: "Hay una manera mucho más rápida: la clave repetida divide el problema en partes simples." },
                { t: "No se puede romper sin la llave.", why: "Puede. La clave que se repite es su punto débil." },
              ],
              explain: r`Las letras 1, 6, 11,… todas usaron el mismo desplazamiento, por lo que forman un cifrado César, y así sucesivamente para cada posición. Para encontrar la longitud de la clave en primer lugar, busque fragmentos repetidos de texto cifrado y mida las distancias entre ellos. Charles Babbage descubrió Vigenère de esta manera alrededor de 1854, y Friedrich Kasiski publicó el método en 1863.`,
            },
          ],
          recap: [
            "Vigenère utiliza una palabra clave repetida para variar el cambio.",
            "Aplana las frecuencias de las letras, derrotando el análisis de frecuencia simple.",
            "Conocer la longitud de la clave la divide en cifrados de desplazamiento simples.",
          ],
        },
      ],
    },
    {
      title: "Criptografía moderna",
      summary: "Secreto perfecto y claves públicas.",
      lessons: [
        {
          id: 'otp',
          title: "La libreta de un solo uso",
          summary: "Un código demostrablemente indescifrable",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Una clave tan larga como el mensaje.",
              body: r`¿Qué pasa si la clave de Vigenère nunca se repite, es completamente aleatoria y es tan larga como el mensaje? Ese es el **bloc de un solo uso**. En la forma moderna, los mensajes son bits y combinamos cada bit de mensaje con un bit clave usando **XOR** (exclusivo o): $0 \oplus 0 = 0$, $0 \oplus 1 = 1$, $1 \oplus 0 = 1$, $1 \oplus 1 = 0$.

Hacer XOR con la misma clave dos veces lo deshace: $(m \oplus k) \oplus k = m$. Entonces, la misma clave cifra y descifra.`,
            },
            {
              type: 'numeric',
              title: "XOR a mano",
              prompt: r`Bits de mensaje $1011$, bits de clave $0110$. ¿Qué es un texto cifrado escrito como un número ordinario (decimal)?`,
              answer: 13,
              wrong: [{ v: 17, why: "XOR no es una suma. Compara poco a poco: 1⊕0, 0⊕1, 1⊕1, 1⊕0." }, { v: 2, why: r`Eso es Y (ambos 1). XOR es 1 cuando los bits **difieren**.` }],
              explain: r`$1011 \oplus 0110 = 1101$, que es $8 + 4 + 1 = 13$. XOR el texto cifrado con la clave nuevamente y obtendrá $1011$.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué es irrompible?",
              prompt: r`Un atacante intercepta el texto cifrado de un solo uso de 5 letras "QXZRM". ¿Por qué no pueden descifrarlo, incluso con una potencia informática ilimitada?`,
              choices: [
                { t: "Cada mensaje de 5 letras es igualmente posible: para cada uno hay una clave que produce este texto cifrado", ok: true },
                { t: "Porque el cifrado es muy complicado.", why: "En realidad es muy simple. La seguridad proviene de la clave aleatoria, no de la complejidad." },
                { t: "Pueden, probando cada tecla", why: "Probar cada tecla produce todos los mensajes posibles (HOLA, ATAQUE,…) sin forma de saber cuál es el correcto." },
              ],
              explain: r`Claude Shannon demostró en la década de 1940 que el bloc de notas de un solo uso tiene un **secreto perfecto**: el texto cifrado no revela nada sobre el mensaje excepto su longitud. Pero la clave debe ser verdaderamente aleatoria, siempre que el mensaje se mantenga en secreto y **nunca reutilizada**. Cuando los agentes soviéticos reutilizaron libretas en la década de 1940, los descifradores de códigos estadounidenses (el proyecto Venona) descifraron miles de mensajes.`,
            },
            {
              type: 'mcq',
              title: "Almohadilla de dos tiempos",
              prompt: r`Un espía descuidado cifra dos mensajes $m_1$ y $m_2$ con la **misma** clave $k$. Un espía realiza XOR de los dos textos cifrados juntos. ¿Qué obtienen?`,
              choices: [
                { t: r`$m_1 \oplus m_2$: la clave se anula, dejando una mezcla de los dos mensajes que se pueden desenredar`, ok: true },
                { t: "Ruido aleatorio", why: r`$(m_1 \oplus k) \oplus (m_2 \oplus k) = m_1 \oplus m_2$: la clave desaparece.` },
                { t: "la clave", why: "La clave cancela; lo que queda depende sólo de los mensajes." },
              ],
              explain: r`Los mensajes en lenguaje natural tienen tanta estructura que $m_1 \oplus m_2$ generalmente se puede separar, por ejemplo, adivinando palabras comunes. Así es exactamente como funcionaron los descifrados de Venona.`,
            },
            {
              type: 'interactive',
              title: "Cualquier mensaje cabe",
              body: r`Eve intercepta el texto cifrado de un solo uso $01011010$. Ella supone que el mensaje era la letra H ($01001000$). Haga clic en los bits de la clave para encontrar la clave que convertiría este texto cifrado en H.`,
              widget: {
                kind: 'bits', n: 8, value: 0,
                readout: (v) => { const m = v ^ 0b01011010; return `clave ${v.toString(2).padStart(8, '0')} · texto cifrado clave XOR = ${m.toString(2).padStart(8, '0')} = **${m >= 32 && m < 127 ? String.fromCharCode(m) : '?'}**`; },
                goal: (v) => v === 0b00010010,
                hint: "Pon un 1 donde el texto cifrado y la H no estén de acuerdo.",
                solution: 0b00010010,
              },
              explain: r`La clave $00010010$ convierte el texto cifrado en H. Pero una clave diferente lo convertiría en cualquier otra letra con la misma facilidad, y todas las claves son igualmente probables. Así que el texto cifrado no le dice a Eva nada en absoluto sobre el mensaje: eso es secreto perfecto.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Material clave",
              prompt: r`Un bloc de notas de un solo uso debe ser tan largo como todo lo que envíe. ¿Cuántos gigabytes de clave se necesitan para enviar una película de 4 gigabytes de forma segura?`,
              unit: 'GB',
              answer: 4,
              wrong: [{ v: 8, why: "La clave tiene la misma longitud que el mensaje, no el doble." }],
              explain: r`4 GB de clave verdaderamente aleatoria, entregada en secreto por adelantado, utilizada una vez y destruida. Es por eso que los blocs de notas de un solo uso se reservan para casos especiales (como la línea directa Moscú-Washington), mientras que el cifrado cotidiano utiliza claves cortas y matemáticas inteligentes.`,
            },
          ],
          recap: [
            "Un pad de un solo uso combina el mensaje con una clave aleatoria de igual longitud (por ejemplo, mediante XOR).",
            "Tiene perfecto secreto, demostrado por Shannon.",
            "Reutilizar la clave destruye su seguridad.",
          ],
        },
        {
          id: 'diffiehellman',
          title: "Compartir un secreto en público",
          summary: "Intercambio de claves Diffie-Hellman",
          icon: 'hand',
          steps: [
            {
              type: 'explain',
              title: "Mezclando pintura",
              body: r`Alice y Bob quieren una clave secreta compartida, pero Eve escucha cada mensaje que envían. En 1976, Whitfield Diffie y Martin Hellman encontraron una manera. Imagínelo con pintura, donde mezclar es fácil pero **desmezclar es imposible**:`,
              widget: {
                kind: 'figure', w: 600, h: 300, maxWidth: 560, label: "Analogía de la mezcla de pintura para el intercambio de claves Diffie-Hellman",
                draw: ({ s, arrow }) => {
                  const T = (x, y, t, extra = {}) => s('text', { x, y, class: 'lbl', 'text-anchor': 'middle', text: t, ...extra });
                  return [
                    T(110, 22, "Alicia"), T(490, 22, 'Bob'), T(300, 22, "publico", { style: 'fill: var(--ink-3)' }),
                    ...pie(s, 300, 62, 20, ['amber']), T(300, 100, "color común", { class: 'tick' }),
                    ...pie(s, 50, 150, 18, ['coral']), T(50, 186, "secreto", { class: 'tick' }),
                    ...pie(s, 160, 150, 22, ['amber', 'coral']),
                    ...pie(s, 550, 150, 18, ['blue']), T(550, 186, "secreto", { class: 'tick' }),
                    ...pie(s, 440, 150, 22, ['amber', 'blue']),
                    arrow(188, 150, 410, 150, { color: 'var(--ink-3)', width: 2 }),
                    arrow(412, 166, 190, 166, { color: 'var(--ink-3)', width: 2 }),
                    T(300, 140, "mezclas enviadas al aire libre", { class: 'tick' }),
                    ...pie(s, 110, 245, 26, ['amber', 'blue', 'coral']), T(110, 290, "La mezcla de Bob + el secreto de Alice", { class: 'tick' }),
                    ...pie(s, 490, 245, 26, ['amber', 'blue', 'coral']), T(490, 290, "La mezcla de Alice + el secreto de Bob", { class: 'tick' }),
                    T(300, 250, "mismo color!", { style: 'fill: var(--success)' }),
                  ];
                },
              },
              after: r`Eve ve el color común y ambas mezclas, pero no puede separar una mezcla para recuperar ninguno de los colores secretos. Alice y Bob terminan cada uno con la misma combinación de los tres.`,
            },
            {
              type: 'explain',
              title: "Con numeros",
              body: r`La versión real utiliza aritmética modular. Todo el mundo conoce un $p$ principal y un $g$ básico. Alice elige un $a$ secreto y envía $A = g^a \bmod p$. Bob elige un $b$ secreto y envía $B = g^b \bmod p$. Entonces:
$$\text{Alicia calcula } B^a \bmod p, \qquad \text{Bob calcula } A^b \bmod p.$$
Ambos son iguales a $g^{ab} \bmod p$. Computar $g^a \bmod p$ es rápido. Se cree que retroceder, de $A$ a $a$ (el **logaritmo discreto**), no es factible cuando $p$ tiene cientos de dígitos.`,
            },
            {
              type: 'numeric',
              title: "El mensaje de Alicia",
              prompt: r`Con $p = 23$ y $g = 5$, el secreto de Alice es $a = 4$. ¿Qué número $A = 5^4 \bmod 23$ envía?`,
              answer: 4,
              wrong: [{ v: 625, why: r`Ese es $5^4$. Ahora toma el resto después de dividir por 23.` }, { v: 20, why: r`Ese es $5 \times 4$. Necesitas $5^4 = 625$, luego el resto mod 23.` }],
              explain: r`$5^4 = 625 = 27 \times 23 + 4$, entonces $A = 4$.`,
            },
            {
              type: 'numeric',
              title: "Eve intenta la fuerza bruta",
              prompt: r`Eve intercepta el $A = 4$ de Alice y conoce $g = 5$, $p = 23$. Intenta $a = 1, 2, 3, \ldots$ por turno, calculando $5^a \bmod 23$ cada vez. ¿Cuál es el primer $a$ que da 4?`,
              answer: 4,
              wrong: [{ v: 2, why: r`$5^2 = 25$, que deja el resto 2, no 4. Continúe: multiplique por 5 y reduzca cada vez.` }],
              explain: r`$5^1 = 5$, $5^2 = 25 \equiv 2$, $5^3 \equiv 2 \times 5 = 10$, $5^4 \equiv 10 \times 5 = 50 \equiv 4$. Entonces $a = 4$, encontrado en cuatro intentos. Con $p = 23$ hay como máximo 22 valores para probar; con un número primo de 600 dígitos hay alrededor de $10^{600}$, mucho más allá de cualquier computadora. La seguridad depende enteramente del tamaño del $p$.`,
            },
            {
              type: 'numeric',
              title: "El número público de Bob.",
              prompt: r`Ahora se une Bob, con los mismos $g = 5$ y $p = 23$. Su secreto es $b = 3$. ¿Qué número $B = 5^3 \bmod 23$ anuncia?`,
              answer: 10,
              wrong: [{ v: 125, why: r`Ese es el propio $5^3$. Reducirlo mod 23: restar múltiplos de 23.` }],
              explain: r`$5^3 = 125 = 5 \times 23 + 10$, entonces $B = 10$. Eve ahora sabe 5, 23, $A$ de Alice y $B = 10$ de Bob, pero no $a$ o $b$.`,
            },
            { /*ix:crypto.diffiehellman*/
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Tiempos versus poderes",
              body: r`Un reloj con 23 horas muestra mod aritmético 23. Sube $a$ y observa dónde llega la respuesta. **Múltiplos** $5a$ marchan en zancadas iguales de 5. **Poderes** $5^a$ salta. Cambia a poderes y encuentra el primer $a > 0$ donde $5^a$ vuelve a 1.`,
              widget: {
                kind: 'graph', stackSliders: true, equal: true, xmin: -1.3, xmax: 1.3, ymin: -1.3, ymax: 1.3, grid: false, axes: false, maxWidth: 440,
                params: {
                  m: { min: 0, max: 1, step: 1, value: 0, label: "operación", color: 'violet', format: (v) => (v ? "poderes" : "múltiplos") },
                  a: { min: 0, max: 22, step: 1, value: 4, label: r`$a$`, color: 'coral', format: (v) => `${v}` },
                },
                extra: ({ plot, p, s }) => {
                  const val = (k) => (p.m ? powmod(5, k, 23) : (5 * k) % 23), P = (v, rad) => { const [x, y] = clock23(v, rad); return [plot.X(x), plot.Y(y)]; };
                  const els = [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 2 })];
                  for (let k = 1; k <= p.a; k++) {
                    const [x1, y1] = P(val(k - 1), 1), [x2, y2] = P(val(k), 1);
                    els.push(s('line', { x1, y1, x2, y2, stroke: 'var(--violet)', 'stroke-width': 2, opacity: 0.35 + (0.65 * k) / Math.max(1, p.a) }));
                  }
                  for (let v = 0; v < 23; v++) {
                    const [x, y] = P(v, 1), [tx, ty] = P(v, 1.15);
                    els.push(s('circle', { cx: x, cy: y, r: 4, class: 'fl-muted' }));
                    els.push(s('text', { x: tx, y: ty + 5, 'text-anchor': 'middle', class: 'lbl halo-text', style: 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px))', text: String(v) }));
                  }
                  const [hx, hy] = P(val(p.a), 1);
                  els.push(s('circle', { cx: hx, cy: hy, r: 9, class: 'fl-coral', stroke: 'var(--card)', 'stroke-width': 3 }));
                  return els;
                },
                readout: (p) => (p.m ? r`$5^{${p.a}} \bmod 23 = ${powmod(5, p.a, 23)}$` : r`$5 \times ${p.a} \bmod 23 = ${(5 * p.a) % 23}$`),
                goal: (p) => p.m === 1 && p.a === 22,
                hint: r`Los poderes comienzan en $5^0 = 1$. Continúe avanzando hasta que el punto de coral aterrice nuevamente en 1.`,
                solution: { m: 1, a: 22 },
              },
              explain: r`$5^{22} \equiv 1$, y en el camino, los poderes de 5 aterrizan **cada** hora del 1 al 22 exactamente una vez, en un orden codificado. Eso es lo que hace que 5 sea una buena base: $g^a$ podría ser cualquier cosa. Las dos operaciones parecen similares pero son mundos diferentes para Eve. Deshacer un múltiplo es fácil: dado que $5 \times 14 = 70 \equiv 1$, multiplicar por 14 recupera $a$ de $5a$ en un solo paso. Deshacer una potencia (el **logaritmo discreto**) no tiene ningún atajo conocido de ese tipo; para un número primo de cientos de dígitos, los métodos más conocidos en computadoras comunes son irremediablemente lentos.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El secreto compartido",
              prompt: r`El secreto de Bob es $b = 3$, por lo que envía $B = 5^3 \bmod 23 = 10$. ¿Qué secreto compartido calcula Alice, $B^a \bmod 23 = 10^4 \bmod 23$?`,
              answer: 18,
              wrong: [{ v: 10000, why: r`Ese es $10^4$. Toma el resto mod 23.` }, { v: 4, why: "Ese es el número público A de Alice. El secreto compartido es B elevado a la potencia a, mod 23." }],
              explain: r`$10^4 = 10{,}000 = 434 \times 23 + 18$, entonces el secreto es **18**. Mira el lado de Bob: $A^b = 4^3 = 64 = 2 \times 23 + 18$. ✓ Eva vio 23, 5, 4 y 10, pero para obtener 18 necesitaría resolver un logaritmo discreto. (Los registros desclasificados revelaron más tarde que James Ellis, Clifford Cocks y Malcolm Williamson del GCHQ de Gran Bretaña habían descubierto ideas de clave pública unos años antes, en secreto).`,
            },
          ],
          recap: [
            "Diffie-Hellman permite que dos personas se pongan de acuerdo sobre un secreto a través de un canal público.",
            r`Cada uno envía $g^{\text{secreto}} \bmod p$; ambos calculan $g^{ab} \bmod p$.`,
            "La seguridad depende de la dificultad del logaritmo discreto.",
          ],
        },
        {
          id: 'hashes',
          title: "Huellas dactilares para datos",
          summary: "Funciones hash y el ataque de cumpleaños.",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Una huella digital",
              body: r`Una **función hash criptográfica** convierte cualquier entrada (una contraseña, un archivo, una película completa) en una salida corta y de duración fija, su **hash**. SHA-256, utilizado ampliamente en Internet, genera 256 bits. Una buena función hash es:

- **Rápido** de calcular.
- **Unidireccional**: dado un hash, no puedes encontrar una entrada que lo produzca.
- **Resistente a colisiones**: no puedes encontrar dos entradas diferentes con el mismo hash.
- **Caótico**: cambia una letra de la entrada y aproximadamente la mitad de los bits de salida se voltean.

Los sitios web almacenan hashes de contraseñas en lugar de las contraseñas mismas; cuando inicias sesión, analizan lo que escribes y comparan.`,
            },
            { /*anim:crypto*/
              type: 'explain',
              kicker: "Explora",
              title: "La avalancha",
              body: r`Aquí está el hash SHA-256 real de un mensaje corto, dibujado como una cuadrícula de 16 × 16 de sus 256 bits ({blue:blue} = 1). Cada mensaje se diferencia del anterior en un solo carácter. {coral:Contornos de coral} marcan los bits que se voltearon.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.3, xmax: 16.3, ymin: -0.3, ymax: 16.3, grid: false, axes: false, maxWidth: 360,
                animate: { param: 't', speed: 0.5, max: 6, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const k = Math.min(5, Math.floor(p.t)), cur = avalancheBits(AVALANCHE[k]), prev = avalancheBits(AVALANCHE[Math.max(0, k - 1)]);
                  let on = '', flip = '';
                  const w = plot.X(0.86) - plot.X(0);
                  cur.forEach((b, i) => {
                    const x = plot.X(i % 16 + 0.07), y = plot.Y(16 - Math.floor(i / 16) - 0.07);
                    if (b) on += `M${x.toFixed(1)} ${y.toFixed(1)}h${w.toFixed(1)}v${w.toFixed(1)}h${(-w).toFixed(1)}z`;
                    if (k > 0 && b !== prev[i]) flip += `M${x.toFixed(1)} ${y.toFixed(1)}h${w.toFixed(1)}v${w.toFixed(1)}h${(-w).toFixed(1)}z`;
                  });
                  return [s('rect', { x: plot.X(0), y: plot.Y(16), width: plot.X(16) - plot.X(0), height: plot.Y(0) - plot.Y(16), class: 'fl-surface' }), s('path', { d: on, class: 'fl-blue' }), s('path', { d: flip, fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2.5 })];
                },
                readout: (p) => {
                  const k = Math.min(5, Math.floor(p.t)), cur = avalancheBits(AVALANCHE[k]), prev = avalancheBits(AVALANCHE[Math.max(0, k - 1)]);
                  const n = cur.reduce((a, b, i) => a + (b !== prev[i] ? 1 : 0), 0);
                  return `mensaje: “${AVALANCHE[k]}”${k ? ` · bits volteados: **${n} de 256**` : ''}`;
                },
              },
              after: r`Cambia un carácter, incluso solo un punto o una letra mayúscula, y aproximadamente **la mitad** de los 256 bits cambian, en un patrón que parece completamente aleatorio. Este **efecto avalancha** es deliberado: si mensajes similares tuvieran hashes similares, un atacante podría descubrir una falsificación poco a poco. Y cambiar el mensaje restaura exactamente el mismo hash, por lo que la huella digital sigue siendo perfectamente confiable.`,
            },
            {
              type: 'mcq',
              title: "Las colisiones deben existir",
              prompt: r`Una función hash asigna todos los archivos posibles a una de las salidas $2^{256}$. ¿Debe haber dos archivos diferentes con el mismo hash?`,
              choices: [
                { t: "Sí: hay más archivos posibles que salidas, por lo que, según el principio de encasillamiento, algunos deben compartirse.", ok: true },
                { t: "No: una buena función hash nunca tiene colisiones", why: "Infinitas entradas, un número finito de salidas: deben existir colisiones. Un buen hachís hace que sean prácticamente imposibles de encontrar." },
                { t: "Sólo si los archivos son idénticos", why: "Diferentes archivos pueden compartir un hash. La cuestión es que nadie puede encontrar ese par." },
              ],
              explain: r`Definitivamente existen colisiones; el objetivo es que nadie pueda **encontrar** uno. Un hash se considera roto una vez que se pueden encontrar colisiones deliberadamente, como sucedió con MD5 (en 2004) y SHA-1 (demostrado públicamente en 2017).`,
            },
            {
              type: 'mcq',
              title: "Sal",
              prompt: r`Los sitios web agregan una "sal" aleatoria a cada contraseña antes de aplicar el hash, almacenando la sal junto con el hash. ¿Qué impide esto?`,
              choices: [
                { t: "Los atacantes utilizan una tabla de hashes precalculada para descifrar las contraseñas de todos a la vez, y contraseñas idénticas con hashes idénticos.", ok: true },
                { t: "Alguien alguna vez adivinó una contraseña", why: "Aún se puede adivinar una contraseña débil. Salt detiene ataques masivos precalculados." },
                { t: "El sitio web ve su contraseña cuando inicia sesión", why: "Aún envías la contraseña; La sal protege los hashes almacenados si se filtran." },
              ],
              explain: r`Sin sal, un atacante codifica millones de contraseñas comunes una vez y busca a cada usuario. Con un salt único por usuario, deberá comenzar de nuevo para cada cuenta. Los buenos sistemas también utilizan funciones hash deliberadamente lentas, como bcrypt o Argon2, por lo que cada suposición cuesta tiempo.`,
            },
            {
              type: 'numeric',
              title: "El ataque de cumpleaños",
              prompt: r`La paradoja del cumpleaños dice que entre aproximadamente $\sqrt{N}$ elementos aleatorios extraídos de las posibilidades de $N$, es probable que se repita. Para un hash de 64 bits ($N = 2^{64}$), ¿aproximadamente cuántas entradas aleatorias debe realizar un atacante para esperar una colisión? Da la respuesta en miles de millones.`,
              unit: "mil millones",
              answer: 2 ** 32 / 1e9,
              tol: 0.05,
              wrong: [{ v: 2 ** 64 / 1e9, relTol: 0.01, why: r`Esas son todas las salidas del $2^{64}$. El efecto de cumpleaños significa que solo necesitas alrededor de $\sqrt{2^{64}} = 2^{32}$.` }],
              explain: r`$\sqrt{2^{64}} = 2^{32} \approx 4.3$ mil millones, que una computadora portátil puede procesar en minutos. Es por eso que los hashes modernos usan 256 bits: una colisión requeriría alrededor de $2^{128}$ intentos, mucho más que todas las computadoras de la Tierra.`,
            },
            {
              type: 'interactive',
              title: "Cumpleaños para hashes",
              body: r`Un hash de juguete solo tiene posibles salidas $N = 2^{16} = 65{,}536$. La posibilidad de que las entradas aleatorias de $n$ incluyan una colisión es $1 - \left(1 - \frac{1}{N}\right)\left(1 - \frac{2}{N}\right)\cdots\left(1 - \frac{n-1}{N}\right)$. Encuentra aproximadamente cuántas entradas dan una probabilidad del **50%**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1000, ymin: 0, ymax: 1, grid: false, height: 260, axes: { xlabel: "entradas hash", ylabel: "posibilidad de una colisión", xticks: 200, yticks: 0.25 },
                params: { n: { min: 0, max: 1000, step: 1, value: 100, label: "entradas", color: 'coral' } },
                curves: [{ f: (x) => 1 - Math.exp(-(x * (x - 1)) / (2 * 65536)), color: 'violet', width: 3 }, { f: () => 0.5, color: 'teal', dash: true }],
                points: [{ x: (p) => p.n, y: (p) => 1 - Math.exp(-(p.n * (p.n - 1)) / (2 * 65536)), color: 'coral' }],
                readout: (p) => { let q = 1; for (let k = 1; k < p.n; k++) q *= 1 - k / 65536; return `Entradas ${p.n}: probabilidad de colisión **${(100 * (1 - q)).toFixed(1)}%** · √N = 256`; },
                goal: (p) => { let q = 1; for (let k = 1; k < p.n; k++) q *= 1 - k / 65536; return Math.abs(1 - q - 0.5) < 0.02; },
                hint: "Es un poco más que √N = 256.",
                solution: { n: 302 },
              },
              explain: r`Aproximadamente **302 entradas**, aproximadamente $1.18\sqrt{N}$, dan probabilidades pares, de 65,536 salidas posibles. Es por eso que un hash con bits $b$ solo ofrece alrededor de $b/2$ bits de resistencia a colisiones, y por qué los hash modernos usan al menos 256 bits.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Colisión de fuerza bruta",
              prompt: r`SHA-256 produce salidas de 256 bits, por lo que es posible realizar hashes $2^{256}$. Según la paradoja del cumpleaños, se espera una colisión después de aproximadamente la raíz cuadrada de tantos intentos. Ese es $2^{\,?}$. Da el exponente.`,
              answer: 128,
              wrong: [{ v: 255, why: r`El ataque de cumpleaños necesita aproximadamente la **raíz cuadrada** del número de salidas.` }, { v: 16, why: r`La raíz cuadrada divide a la mitad el exponente: 256/2.` }],
              explain: r`Intentos $\sqrt{2^{256}} = 2^{128} \approx 3 \times 10^{38}$: incluso todas las computadoras del mundo que funcionan durante la edad del universo apenas lo rayarían. Esa aceleración de raíz cuadrada es la razón por la que las salidas de hash se realizan el doble de tiempo que el nivel de seguridad deseado.`,
            },
          ],
          recap: [
            "Los hashes son huellas dactilares de datos cortas y de longitud fija.",
            "Las colisiones deben existir (casillero), pero no deben ser factibles de encontrar.",
            r`El ataque de cumpleaños encuentra colisiones en aproximadamente $\sqrt{N}$ intentos, por lo que los hashes necesitan salidas largas.`,
          ],
        },
      ],
    },
    {
      title: "Criptografía de clave pública",
      summary: "RSA y firmas digitales.",
      lessons: [
        {
          id: 'rsa',
          title: 'RSA',
          summary: "Un candado que cualquiera puede cerrar",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Claves públicas y privadas",
              body: r`Diffie-Hellman acepta un secreto compartido. En 1977, Ron Rivest, Adi Shamir y Leonard Adleman fueron más allá: un sistema en el que todos pueden publicar una **clave pública** para bloquear mensajes, mientras que sólo ellos tienen la **clave privada** que los abre, como si se repartieran candados abiertos.

La seguridad de RSA se basa en un hecho simple: multiplicar dos números primos grandes es fácil, pero se cree que **factorizar** su producto en los números primos es extremadamente difícil.`,
            },
            {
              type: 'explain',
              title: "Construyendo una clave",
              body: r`Un ejemplo de juguete:
1. Elige los primos $p = 5$ y $q = 11$. Publicar $n = pq = 55$.
2. Calcula $\varphi = (p - 1)(q - 1) = 40$ y manténgalo en secreto.
3. Elige un exponente público $e = 3$ (que no comparte ningún factor con 40).
4. Encuentra el exponente privado $d$ con $e \cdot d \equiv 1 \pmod{40}$.

Para cifrar un número $m$: $c = m^e \bmod n$. Para descifrar: $m = c^d \bmod n$.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Encuentra la clave privada",
              prompt: r`Encuentra $d$ entre 1 y 39 de modo que $3d$ deje el resto **1** cuando se divide por 40.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 40, ymin: 0, ymax: 40, grid: 5, gridY: 5, height: 260, axes: { xlabel: 'd', ylabel: "modelo 3d 40" },
                params: { d: { min: 1, max: 39, step: 1, value: 5, slider: false } },
                extra: ({ plot, s }) => Array.from({ length: 39 }, (_, i) => i + 1).map((d) => s('circle', { cx: plot.X(d), cy: plot.Y((3 * d) % 40), r: 3.5, class: 'fl-ink' })),
                points: [{ x: (p) => p.d, y: (p) => (3 * p.d) % 40, drag: { x: 'd' }, color: 'coral' }],
                readout: (p) => r`$3 \times ${p.d} = ${3 * p.d} \equiv ${(3 * p.d) % 40} \pmod{40}$`,
                goal: (p) => (3 * p.d) % 40 === 1,
                hint: r`Necesitas $3d = 41, 81, 121, \dots$: ¿cuál de estos es divisible por 3?`,
                solution: { d: 27 },
              },
              explain: r`$3 \times 27 = 81 = 2 \times 40 + 1$, así $d = 27$. Buscar 39 valores es fácil, pero las claves reales tienen $\varphi$ cientos de dígitos de largo. El porta llaves encuentra $d$ al instante con el algoritmo euclidiano extendido, pero eso necesita $\varphi$, que a su vez necesita los primos secretos.`,
            },
            {
              type: 'numeric',
              title: "Cifrar",
              prompt: r`Cifre el mensaje $m = 7$ con la clave pública $(n, e) = (55, 3)$: calcule $c = 7^3 \bmod 55$.`,
              answer: powmod(7, 3, 55),
              wrong: [{ v: 343, why: r`Ese es $7^3$. Toma el resto después de dividir por 55.` }, { v: 21, why: r`Ese es $7 \times 3$. RSA usa poderes.` }],
              explain: r`$7^3 = 343 = 6 \times 55 + 13$, entonces $c = 13$. Cualquiera puede hacer esto con la clave pública. El descifrado necesita $d$: $13^{27} \bmod 55 = 7$, como puede comprobar con una computadora.`,
            },
            {
              type: 'mcq',
              title: "Por que funciona",
              prompt: r`¿Por qué elevar a la potencia $e$ y luego a la potencia $d$ devuelve el mensaje original?`,
              choices: [
                { t: r`Debido a que $ed \equiv 1 \pmod{\varphi}$, y según el teorema de Euler, $m^{\varphi} \equiv 1 \pmod n$, entonces $m^{ed} = m^{1 + k\varphi} \equiv m$`, ok: true },
                { t: "Porque 3 × 27 = 81 es un cuadrado perfecto", why: "Eso es una coincidencia. Lo que importa es que ed deja el resto 1 mod φ." },
                { t: "Sólo funciona para números pequeños.", why: "Funciona para cualquier mensaje menor que n; RSA real usa n con más de 600 dígitos." },
              ],
              explain: r`El teorema de Euler generaliza el pequeño teorema de Fermat: para $m$ que no comparte ningún factor con $n$, $m^{\varphi(n)} \equiv 1$. Entonces $m^{ed} = m \cdot (m^{\varphi})^k \equiv m \cdot 1 = m$. (También funciona para el otro $m$, mediante un argumento un poco más largo).`,
            },
            {
              type: 'numeric',
              title: "Rompiendo el juguete",
              prompt: r`Un atacante ve la clave pública $n = 77$, $e = 7$. Factoriza $n$ para encontrar $\varphi = (p - 1)(q - 1)$.`,
              answer: 60,
              wrong: [{ v: 77, why: "φ no es n en sí mismo. Factoriza 77 = 7 × 11, luego calcula (7 − 1)(11 − 1)." }, { v: 76, why: "Eso es n − 1, que sólo funciona si n es primo." }],
              explain: r`$77 = 7 \times 11$, entonces $\varphi = 6 \times 10 = 60$, y de ahí sigue $d$ ($7d \equiv 1 \pmod{60}$ da $d = 43$). La factorización es todo el juego: pequeños números caen instantáneamente, pero nadie sabe cómo factorizar un $n$ de 2048 bits en un tiempo razonable.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Amenaza cuántica",
              prompt: r`En 1994, Peter Shor encontró un algoritmo cuántico que factoriza números grandes de manera eficiente. ¿Qué significa esto para RSA?`,
              choices: [
                { t: "Una computadora cuántica lo suficientemente grande podría romperlo, por eso se están adoptando nuevos algoritmos \"postcuánticos\"", ok: true },
                { t: "RSA ya está roto hoy", why: "Las computadoras cuánticas actuales son demasiado pequeñas y ruidosas para factorizar claves RSA reales." },
                { t: "Nada: las computadoras cuánticas no pueden hacer aritmética", why: "El algoritmo de Shor es una amenaza genuina una vez que las máquinas sean lo suficientemente grandes." },
              ],
              explain: r`El algoritmo de Shor rompería tanto RSA como Diffie-Hellman. En 2024, el organismo de normalización estadounidense NIST publicó sus primeros estándares de criptografía poscuántica, basados ​​en problemas de red que ningún algoritmo cuántico conocido resuelve rápidamente.`,
            },
          ],
          recap: [
            r`RSA: clave pública $(n, e)$, clave privada $d$ con $ed \equiv 1 \pmod{\varphi}$.`,
            r`Cifrar $c = m^e \bmod n$; descifrar $m = c^d \bmod n$.`,
            "Su seguridad depende de que el factoring sea complicado; las computadoras cuánticas lo amenazan.",
          ],
        },
        {
          id: 'signatures',
          title: "Firmas digitales",
          summary: "Demostrar quién envió un mensaje",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              title: "Ejecutando RSA al revés",
              body: r`RSA también puede **firmar**. Usando la clave privada, Alice calcula una firma $s = h^d \bmod n$, donde $h$ es el hash de su mensaje. Cualquiera puede verificarlo con su clave pública: verifique que $s^e \bmod n = h$.

Sólo alguien con $d$ puede generar una firma válida, pero todos pueden verificarla. Las firmas prueban que **quién** envió un mensaje y que **no fue alterado**.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "¿Falsificar una firma?",
              prompt: r`Con la clave pública de Alice $(n, e) = (55, 3)$, un mensaje tiene el hash $h = 9$. Sin conocer $d$, busque la firma $s$ que verifica: $s^3 \bmod 55 = 9$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 55, ymin: 0, ymax: 55, grid: 5, gridY: 5, height: 260, axes: { xlabel: "firma del candidato f", ylabel: 's³ mod 55' },
                params: { s: { min: 0, max: 54, step: 1, value: 20, slider: false } },
                extra: ({ plot, s }) => Array.from({ length: 55 }, (_, i) => s('circle', { cx: plot.X(i), cy: plot.Y(powmod(i, 3, 55)), r: 3.5, class: 'fl-ink' })),
                curves: [{ f: () => 9, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.s, y: (p) => powmod(p.s, 3, 55), drag: { x: 's' }, color: 'violet' }],
                readout: (p) => r`$${p.s}^3 \bmod 55 = ${powmod(p.s, 3, 55)}$ ${powmod(p.s, 3, 55) === 9 ? "✓ firma válida" : ''}`,
                goal: (p) => powmod(p.s, 3, 55) === 9,
                hint: "Encuentra el punto que se encuentra en la línea discontinua.",
                solution: { s: 4 },
              },
              explain: r`$s = 4$, desde $4^3 = 64 \equiv 9 \pmod{55}$. Alice lo entiende directamente como $9^{27} \bmod 55$. Con sólo 55 candidatos, un falsificador puede buscar; con $n$ tiene cientos de dígitos, hay demasiados y el patrón codificado no ofrece atajos.`,
            },
            {
              type: 'mcq',
              title: "Manipulación",
              prompt: r`Eve cambia una palabra de un contrato firmado pero conserva la firma de Alice. ¿Qué pasa cuando Bob lo verifica?`,
              choices: [
                { t: "El contrato modificado tiene un hash diferente, por lo que la firma ya no coincide y la verificación falla", ok: true },
                { t: "Verifica bien: la firma pertenece a Alice", why: "Una firma está vinculada al hash exacto del mensaje exacto." },
                { t: "Bob no puede saberlo sin preguntarle a Alice", why: "La verificación sólo necesita la clave pública de Alice y el mensaje." },
              ],
              explain: r`Cambiar cualquier parte del mensaje cambia su hash por completo, por lo que la firma anterior falla. Es por eso que cada actualización de software que instala su teléfono se compara con la firma del fabricante.`,
            },
            {
              type: 'mcq',
              title: "El candado en tu navegador",
              prompt: r`Cuando visita un sitio web seguro, ¿cómo sabe su navegador que realmente está hablando con su banco y no con un impostor?`,
              choices: [
                { t: "El sitio presenta un certificado: su clave pública, firmada digitalmente por una autoridad certificadora confiable.", ok: true },
                { t: "Comprueba los colores y el logotipo del sitio web.", why: "Los impostores pueden copiarlos fácilmente. La prueba es criptográfica." },
                { t: "El banco envía una contraseña a su navegador por correo electrónico", why: "No hay ningún correo electrónico involucrado; los certificados y las firmas hacen el trabajo." },
              ],
              explain: r`Su navegador confía en un pequeño conjunto de autoridades certificadoras, cuyas claves públicas vienen integradas. Una cadena de firmas las vincula a la clave del banco, luego las dos partes acuerdan una clave de sesión (a menudo de Diffie-Hellman) para cifrar la conversación.`,
            },
            {
              type: 'mcq',
              title: "Firmar la huella digital",
              prompt: r`Los esquemas de firma reales firman un breve hash del mensaje en lugar del mensaje en sí. ¿Por qué?`,
              choices: [
                { t: r`La firma es lenta para datos largos; un hash es corto y cualquier cambio en el mensaje lo cambia`, ok: true },
                { t: r`Los hash son secretos`, why: r`Las funciones hash son públicas; su seguridad proviene de que son difíciles de revertir o colisionar.` },
                { t: r`Hace que las firmas sean más largas.`, why: r`Hace que la firma sea más rápida; el tamaño de la firma lo fija la clave.` },
              ],
              explain: r`Un hash seguro actúa como una huella digital: firmarlo te vincula al mensaje exacto. Eso solo funciona si nadie puede encontrar dos mensajes con el mismo hash, razón por la cual se retiraron los hashes rotos como MD5 y SHA-1.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Verificar una firma",
              prompt: r`La clave pública de Alice es $(n, e) = (55, 3)$. Un mensaje dice provenir de ella con el hash $h = 13$ y la firma $s = 7$. Calcula $s^3 \bmod 55$. ¿Es válida la firma?`,
              answer: powmod(7, 3, 55),
              wrong: [{ v: 343, why: "Reducir mod 55." }],
              explain: r`$7^3 = 343 \equiv 13 \pmod{55}$, que coincide con el hash: la firma es válida. (Es el mismo cálculo que cifrar 7, pero se usa al revés).`,
            },
          ],
          recap: [
            r`Firme con la clave privada: $s = h^d \bmod n$; verificar con la clave pública: $s^e \bmod n = h$.`,
            "Cualquier cambio en el mensaje cambia su hash y rompe la firma.",
            "Los certificados encadenan firmas para mantener auténticas las conexiones web.",
          ],
        },
      ],
    },
  ],
};
