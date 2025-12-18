export function decodeIfEscaped(text) {
  if (!text) return '';

  if (text.includes('&lt;') || text.includes('&gt;')) {
    const doc = new DOMParser().parseFromString(text, 'text/html');
    return doc.documentElement.textContent;
  }
  return text;
}
