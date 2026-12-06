import { bump, decayed, RULES } from '@/lib/engine';
import { getSession, getSettings, setSession, type Message } from '@/lib/settings';

// The service worker owns the fatigue score and Focus Mode. Pages never talk to each
// other: they all read the same chrome.storage values and redraw when those change.

let lastSwitchAt = 0;

async function addFatigue(amount: number) {
  const [s, cfg] = await Promise.all([getSession(), getSettings()]);
  const score = bump(s.score, s.scoreAt, amount);
  const patch: Partial<typeof s> = { score, scoreAt: Date.now() };
  await setSession(patch);
  if (cfg.auto && !s.focus && score >= cfg.threshold) await setFocus(true);
}

const today = () => new Date().toDateString();

/** Focus Mode on/off, keeping today's focus minutes. */
async function setFocus(on: boolean) {
  const s = await getSession();
  if (on === s.focus) return s;
  const fresh = s.day !== today();
  const base = fresh ? { day: today(), focusMinutes: 0, bursts: 0 } : {};
  const minutes = !on && s.focusSince ? (Date.now() - s.focusSince) / 60000 : 0;
  return setSession({
    ...base,
    focus: on,
    focusSince: on ? Date.now() : 0,
    focusMinutes: (fresh ? 0 : s.focusMinutes) + minutes,
  });
}

async function paintBadge() {
  const s = await getSession();
  await chrome.action.setBadgeBackgroundColor({ color: '#2f6f5e' });
  await chrome.action.setBadgeText({ text: s.focus ? 'on' : '' });
}

async function simplify(text: string): Promise<{ ok: boolean; text: string }> {
  const cfg = await getSettings();
  if (!cfg.apiKey) {
    return { ok: false, text: 'Add an API key on the SynFlow options page to use Simplify. Everything else works without one.' };
  }
  try {
    const res = await fetch(`${cfg.apiBase.replace(/\/$/, '')}/chat/completions`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${cfg.apiKey}` },
      body: JSON.stringify({
        model: cfg.model,
        temperature: 0.3,
        messages: [
          {
            role: 'system',
            content:
              'You help students with ADHD and dyslexia read hard text. Rewrite the passage in plain words. ' +
              'Start with one sentence that says what it is about. Then give 3 to 5 short bullet points with "- ". ' +
              'If there is a tricky idea, end with one line that starts "Think of it like" and gives an everyday comparison. ' +
              'Keep every fact, formula and number. No headings, no bold.',
          },
          { role: 'user', content: text.slice(0, 6000) },
        ],
      }),
    });
    const body = await res.json();
    if (!res.ok) return { ok: false, text: body?.error?.message ?? `The API answered ${res.status}.` };
    return { ok: true, text: body.choices?.[0]?.message?.content?.trim() ?? '' };
  } catch (err) {
    return { ok: false, text: `Could not reach the API: ${(err as Error).message}` };
  }
}

export default defineBackground(() => {
  chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({ id: 'synflow-simplify', title: 'Simplify with SynFlow', contexts: ['selection'] });
    chrome.contextMenus.create({ id: 'synflow-read', title: 'Read aloud with SynFlow', contexts: ['selection', 'page'] });
  });

  chrome.tabs.onActivated.addListener(async () => {
    const now = Date.now();
    const hop = now - lastSwitchAt < RULES.rapidSwitchMs;
    lastSwitchAt = now;
    const s = await getSession();
    await setSession({ switches: s.switches + 1 });
    if (hop) await addFatigue(RULES.switchPenalty);
  });

  chrome.contextMenus.onClicked.addListener(async (info, tab) => {
    if (info.menuItemId === 'synflow-read' && tab?.id) {
      chrome.tabs.sendMessage(tab.id, { type: 'read-aloud' } satisfies Message).catch(() => {});
      return;
    }
    if (info.menuItemId !== 'synflow-simplify' || !tab?.id || !info.selectionText) return;
    const tabId = tab.id;
    chrome.tabs.sendMessage(tabId, { type: 'simplify-result', ok: true, text: '' } satisfies Message).catch(() => {});
    const result = await simplify(info.selectionText);
    chrome.tabs.sendMessage(tabId, { type: 'simplify-result', ...result } satisfies Message).catch(() => {});
  });

  chrome.runtime.onMessage.addListener((msg: Message, _sender, reply) => {
    (async () => {
      if (msg.type === 'scroll-burst') await addFatigue(RULES.scrollPenalty);
      if (msg.type === 'focus') await setFocus(msg.on);
      if (msg.type === 'reset') {
        await setFocus(false);
        await setSession({ score: 0, scoreAt: Date.now(), switches: 0 });
      }
      if (msg.type === 'timer') {
        const ms = msg.minutes * 60000;
        const s = await getSession();
        await setSession({ timerEndsAt: msg.minutes ? Date.now() + ms : 0, timerTotal: ms, bursts: s.bursts + (msg.minutes ? 1 : 0) });
      }
      if (msg.type === 'simplify') return reply(await simplify(msg.text));
      const s = await getSession();
      reply({ ...s, score: decayed(s.score, s.scoreAt) });
    })();
    return true; // keep the channel open for the async reply
  });

  // Keyboard: Alt+Shift+F toggles Focus Mode, Alt+Shift+R reads the page aloud.
  chrome.commands.onCommand.addListener(async (command, tab) => {
    if (command === 'toggle-focus') await setFocus(!(await getSession()).focus);
    if (command === 'read-aloud' && tab?.id) chrome.tabs.sendMessage(tab.id, { type: 'read-aloud' } satisfies Message).catch(() => {});
  });

  chrome.storage.onChanged.addListener((changes) => {
    if (changes.session) paintBadge();
  });
  paintBadge();
});
