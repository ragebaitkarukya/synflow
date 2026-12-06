import { createScrollWatch } from '@/lib/engine';
import { getSession, getSettings, TINTS, type Message, type Session, type Settings } from '@/lib/settings';
import { applyBionic, removeBionic } from './bionic';
import { createReader } from './read-aloud';
import overlayCss from './overlay.css?inline';
import './page.css';

export default defineContentScript({
  matches: ['<all_urls>'],
  runAt: 'document_idle',
  async main() {
    // One shadow root holds everything SynFlow draws, so page CSS can't reach it.
    const host = document.createElement('div');
    host.dataset.synflow = '';
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = `
      <style>${overlayCss}</style>
      <div class="layer">
        <div class="tint"></div>
        <div class="dim top"></div><div class="dim bottom"></div>
        <div class="burst"><i></i></div>
      </div>
      <div class="card pill" hidden><span class="dot"></span><span>Focus Mode</span><button data-act="off">Turn off</button></div>
      <div class="card pill reading" hidden><span class="dot"></span><span>Reading aloud</span><button data-act="stop">Stop</button></div>
      <div class="shield" hidden role="dialog" aria-label="Paused during your focus burst">
        <div class="card shield-card">
          <p class="shield-kicker">Focus burst running</p>
          <h2><span class="shield-left"></span> left. This site can wait.</h2>
          <p>You asked SynFlow to keep distracting sites closed until the burst ends.</p>
          <div class="shield-row"><button data-act="back">Go back</button><button data-act="let-in" class="quiet">Open it anyway</button></div>
        </div>
      </div>
      <div class="card toast" hidden role="status"></div>
      <section class="card panel" hidden aria-live="polite">
        <header><span>Simplified</span><button data-act="close" aria-label="Close">Close</button></header>
        <div class="body"></div>
      </section>`;
    document.documentElement.append(host);

    const $ = <T extends Element>(s: string) => root.querySelector(s) as T;
    const layer = $<HTMLElement>('.layer');
    const tint = $<HTMLElement>('.tint');
    const dimTop = $<HTMLElement>('.dim.top');
    const dimBottom = $<HTMLElement>('.dim.bottom');
    const burst = $<HTMLElement>('.burst');
    const burstFill = $<HTMLElement>('.burst i');
    const pill = $<HTMLElement>('.pill');
    const toast = $<HTMLElement>('.toast');
    const panel = $<HTMLElement>('.panel');
    const panelBody = $<HTMLElement>('.panel .body');
    const readingPill = $<HTMLElement>('.pill.reading');
    const shield = $<HTMLElement>('.shield');
    const shieldLeft = $<HTMLElement>('.shield-left');
    const reader = createReader((on) => (readingPill.hidden = !on));
    let rate = 0.95;

    const send = (m: Message) => chrome.runtime.sendMessage(m).catch(() => {});

    // Reading ruler: a clear band of about three lines follows the pointer, the rest dims.
    const BAND = 96;
    let targetY = innerHeight / 2;
    let y = targetY;
    let rulerOn = false;
    let raf = 0;
    const drawRuler = () => {
      y += (targetY - y) * 0.25; // light smoothing so the band glides instead of jittering
      dimTop.style.height = `${Math.max(0, y - BAND / 2)}px`;
      dimBottom.style.top = `${y + BAND / 2}px`;
      raf = Math.abs(targetY - y) > 0.5 ? requestAnimationFrame(drawRuler) : 0;
    };
    addEventListener('pointermove', (e) => {
      if (!rulerOn) return;
      targetY = e.clientY;
      if (!raf) raf = requestAnimationFrame(drawRuler);
    }, { passive: true });

    // Micro-burst timer: a thin bar across the top that empties as the burst runs out.
    let tick = 0;
    const drawTimer = (s: Session) => {
      clearInterval(tick);
      const live = s.timerEndsAt > Date.now();
      burst.classList.toggle('on', live);
      if (!live) return;
      const paint = () => {
        const left = s.timerEndsAt - Date.now();
        burstFill.style.transform = `scaleX(${Math.max(0, left / s.timerTotal)})`;
        if (left <= 0) {
          clearInterval(tick);
          burst.classList.remove('on');
          if (document.visibilityState === 'visible') say('Burst done. Look away from the screen for a minute.');
        }
      };
      paint();
      tick = window.setInterval(paint, 1000);
    };

    let toastTimer = 0;
    function say(text: string) {
      toast.textContent = text;
      toast.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => (toast.hidden = true), 6000);
    }

    // Distraction shield: during a burst, sites on the list are covered until it ends.
    const siteHost = location.hostname.replace(/^www\./, '');
    let shieldTick = 0;
    const drawShield = (cfg: Settings, s: Session) => {
      clearInterval(shieldTick);
      const listed = cfg.blocklist.some((d) => siteHost === d || siteHost.endsWith('.' + d));
      const live = cfg.shield && listed && s.timerEndsAt > Date.now() && !sessionStorage.getItem('synflow-let-in');
      shield.hidden = !live;
      if (!live) return;
      const paint = () => {
        const left = s.timerEndsAt - Date.now();
        if (left <= 0) return (shield.hidden = true);
        shieldLeft.textContent = `${Math.ceil(left / 60000)} min`;
      };
      paint();
      shieldTick = window.setInterval(paint, 5000);
    };

    let bionicOn = false;
    function apply(cfg: Settings, s: Session) {
      rate = cfg.voiceRate;
      drawShield(cfg, s);
      const on = s.focus;
      tint.style.background = cfg.tint === 'off' ? 'transparent' : TINTS[cfg.tint];
      tint.classList.toggle('on', on && cfg.tint !== 'off');
      rulerOn = on && cfg.ruler;
      layer.classList.toggle('ruler-on', rulerOn);
      if (rulerOn) drawRuler();
      document.documentElement.classList.toggle('synflow-type', on && cfg.typography);
      const wantBionic = on && cfg.bionic;
      if (wantBionic !== bionicOn) {
        bionicOn = wantBionic;
        wantBionic ? applyBionic() : removeBionic();
      }
      pill.hidden = !on;
      drawTimer(s);
    }

    const refresh = async () => apply(await getSettings(), await getSession());
    chrome.storage.onChanged.addListener(refresh);
    await refresh();

    // Erratic scrolling (many direction flips in a few seconds) feeds the fatigue score.
    addEventListener('scroll', createScrollWatch(() => send({ type: 'scroll-burst' })), { passive: true });

    // Simplify panel, filled by the background worker after "Simplify with SynFlow".
    chrome.runtime.onMessage.addListener((msg: Message) => {
      if (msg.type === 'read-aloud') return reader.reading ? reader.stop() : reader.start(rate);
      if (msg.type === 'stop-reading') return reader.stop();
      if (msg.type !== 'simplify-result') return;
      panel.hidden = false;
      if (!msg.text) {
        panelBody.innerHTML = '<p class="wait">Reading the passage…</p>';
        return;
      }
      panelBody.replaceChildren(...render(msg.text, msg.ok));
    });

    root.addEventListener('click', (e) => {
      const act = (e.target as HTMLElement).closest('button')?.dataset.act;
      if (act === 'off') send({ type: 'focus', on: false });
      if (act === 'close') panel.hidden = true;
      if (act === 'stop') reader.stop();
      if (act === 'back') history.length > 1 ? history.back() : (location.href = 'about:blank');
      if (act === 'let-in') {
        sessionStorage.setItem('synflow-let-in', '1');
        shield.hidden = true;
      }
    });
    addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !panel.hidden) panel.hidden = true;
      if (e.key === 'Escape' && reader.reading) reader.stop();
    });
  },
});

// Turn the model's plain text into paragraphs and a list without trusting it as HTML.
function render(text: string, ok: boolean): Node[] {
  if (!ok) {
    const p = document.createElement('p');
    p.className = 'err';
    p.textContent = text;
    return [p];
  }
  const out: Node[] = [];
  let list: HTMLUListElement | null = null;
  for (const line of text.split('\n').map((l) => l.trim()).filter(Boolean)) {
    if (/^[-*•]\s/.test(line)) {
      list ??= document.createElement('ul');
      const li = document.createElement('li');
      li.textContent = line.replace(/^[-*•]\s/, '');
      list.append(li);
      continue;
    }
    if (list) out.push(list), (list = null);
    const p = document.createElement('p');
    p.textContent = line;
    out.push(p);
  }
  if (list) out.push(list);
  return out;
}
