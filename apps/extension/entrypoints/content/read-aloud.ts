// Read aloud: the browser's own speech voices read the page from where you are, and the
// word being spoken is highlighted so your eyes and ears stay on the same place. Nothing is
// sent anywhere; speechSynthesis runs on the device.

const READ = 'p, li, td, dd, blockquote, figcaption, h1, h2, h3, h4, h5, h6';
const SKIP = 'script, style, code, pre, textarea, input, select, svg, math, nav, footer, [aria-hidden="true"], [data-synflow]';

type Piece = { node: Text; start: number };

function collect(from: Node | null): { text: string; pieces: Piece[] } {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      const el = n.parentElement;
      if (!el || !n.nodeValue?.trim() || el.closest(SKIP) || !el.closest(READ)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  const pieces: Piece[] = [];
  let text = '';
  let started = !from;
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    if (!started) {
      // start at the selection, or at the first text that is on screen
      if (from instanceof Text ? node === from : (node.parentElement!.getBoundingClientRect().bottom > 80)) started = true;
      else continue;
    }
    pieces.push({ node, start: text.length });
    text += node.nodeValue + ' ';
    if (text.length > 30000) break;
  }
  return { text, pieces };
}

export function createReader(onState: (reading: boolean) => void) {
  const supportsHighlight = 'highlights' in CSS;
  let reading = false;

  function mark(pieces: Piece[], at: number, len: number) {
    if (!supportsHighlight) return;
    let i = pieces.length - 1;
    while (i > 0 && pieces[i].start > at) i--;
    const p = pieces[i];
    const offset = at - p.start;
    const max = p.node.nodeValue!.length;
    if (offset < 0 || offset >= max) return;
    const range = document.createRange();
    range.setStart(p.node, offset);
    range.setEnd(p.node, Math.min(max, offset + Math.max(len, 1)));
    (CSS as any).highlights.set('synflow-word', new (window as any).Highlight(range));
    const r = range.getBoundingClientRect();
    if (r.top < 60 || r.bottom > innerHeight - 60) window.scrollBy({ top: r.top - innerHeight / 3, behavior: 'smooth' });
  }

  function stop() {
    speechSynthesis.cancel();
    if (supportsHighlight) (CSS as any).highlights.delete('synflow-word');
    if (reading) onState((reading = false));
  }

  function start(rate: number) {
    stop();
    const sel = getSelection();
    const anchor = sel && !sel.isCollapsed ? sel.anchorNode : null;
    const { text, pieces } = collect(anchor);
    if (!text.trim()) return;
    // Chrome stops long utterances after ~15s on some voices, so speak in sentence-sized chunks.
    const chunks = text.match(/[^.!?]+[.!?]+["')\]]*\s*|[^.!?]+$/g) ?? [text];
    let base = 0;
    onState((reading = true));
    chunks.forEach((chunk, k) => {
      const u = new SpeechSynthesisUtterance(chunk);
      const offset = base;
      base += chunk.length;
      u.rate = rate;
      u.lang = document.documentElement.lang || 'en';
      u.onboundary = (e) => e.name === 'word' && mark(pieces, offset + e.charIndex, (e as any).charLength ?? 1);
      if (k === chunks.length - 1) u.onend = () => stop();
      speechSynthesis.speak(u);
    });
  }

  return { start, stop, get reading() { return reading; } };
}
