// Split prose only outside formulas, inline code and other Markdown formatting.
// Keep structured blocks intact so lists, callouts and display math still render together.
export function fragments(source) {
  if (!source) return [];
  if (/\\\$|:::|^\s*(?:[-*]|\d+\.)\s|^\s*<|\$\$/m.test(source)) return [source];
  const tokens = source.match(/\$[^$]*\$|`[^`]*`|\*\*[\s\S]*?\*\*|\*[^*\n]+\*|\{(?:blue|teal|amber|violet|green|coral|red|pink):[^}]*\}|[^$`*{]+|[\s\S]/g) || [];
  const parts = [''];
  for (const token of tokens) {
    if (/^[$`*{]/.test(token)) { parts[parts.length - 1] += token; continue; }
    for (const [index, chunk] of token.split(/(?<=[.!?])\s+(?=[¿¡A-ZÁÉÍÓÚÑ0-9])|\n\s*\n/u).entries()) {
      if (index > 0) parts.push('');
      parts[parts.length - 1] += chunk;
    }
  }
  return parts.map(s => s.trim()).filter(Boolean);
}

