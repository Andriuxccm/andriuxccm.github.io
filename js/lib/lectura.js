import { h } from './dom.js';

export function lecturaPrimaria(course, partes) {
  if (!['Primaria', 'Entrada a la escuela'].includes(course?.stage) || !globalThis.speechSynthesis || !globalThis.SpeechSynthesisUtterance) return null;
  const text = partes.filter(Boolean).join('. ').replace(/[＊*]/g, '').replace(/×/g,' por ').replace(/÷/g,' entre ').replace(/−/g,' menos ').replace(/=/g,' igual a ');
  if (!text) return null;
  let speech;
  const button = h('button.btn.btn-sm', {type:'button'}, 'Escuchar en español');
  function stop() {
    if (speech) {
      speech.onend = null;
      speech.onerror = null;
      speech = null;
      speechSynthesis.cancel();
      button.textContent = 'Escuchar en español';
    }
  }
  button.addEventListener('click', () => {
    if (speech) { stop(); return; }
    speechSynthesis.cancel();
    speech = new SpeechSynthesisUtterance(text);
    speech.lang = 'es-ES';
    speech.rate = 0.9;
    speech.onend = speech.onerror = () => { speech = null; button.textContent = 'Escuchar en español'; };
    button.textContent = 'Detener lectura';
    speechSynthesis.speak(speech);
  });
  return {button, stop};
}
