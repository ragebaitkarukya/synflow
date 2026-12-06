// Bionic reading: bold the first half of every word so the eye has an anchor.
// Only plain text nodes inside reading elements are touched; each one is wrapped in a
// span that remembers the original text, so turning it off puts the page back exactly.

const READ = 'p, li, td, dd, blockquote, figcaption, h1, h2, h3, h4, h5, h6';
const SKIP = 'script, style, code, pre, kbd, samp, textarea, input, select, svg, math, [contenteditable], [data-synflow]';
const MAX_NODES = 5000;

function boldWord(word: string) {
  const letters = word.match(/[\p{L}\p{N}]/gu)?.length ?? 0;
  if (letters < 2) return null;
  const cut = Math.ceil(letters / 2);
  let seen = 0;
  for (let i = 0; i < word.length; i++) {
    if (/[\p{L}\p{N}]/u.test(word[i]) && ++seen === cut) return [word.slice(0, i + 1), word.slice(i + 1)];
  }
  return null;
}

export function applyBionic(root: ParentNode = document.body) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      const el = n.parentElement;
      if (!el || !n.nodeValue?.trim()) return NodeFilter.FILTER_REJECT;
      if (el.closest(SKIP) || !el.closest(READ)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  const nodes: Text[] = [];
  while (walker.nextNode() && nodes.length < MAX_NODES) nodes.push(walker.currentNode as Text);

  for (const node of nodes) {
    const span = document.createElement('span');
    span.dataset.synflowBionic = '';
    for (const part of node.nodeValue!.split(/(\s+)/)) {
      const split = /\s/.test(part) ? null : boldWord(part);
      if (!split) {
        span.append(part);
        continue;
      }
      const b = document.createElement('b');
      b.className = 'synflow-b';
      b.textContent = split[0];
      span.append(b, split[1]);
    }
    node.replaceWith(span);
  }
}

export function removeBionic() {
  document.querySelectorAll<HTMLElement>('[data-synflow-bionic]').forEach((span) => {
    span.replaceWith(document.createTextNode(span.textContent ?? ''));
  });
  document.body.normalize();
}
