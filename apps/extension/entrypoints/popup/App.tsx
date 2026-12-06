import { useEffect, useState } from 'react';
import { DEFAULTS, EMPTY_SESSION, getSettings, setSettings, TINTS, type Message, type Session, type Settings, type Tint } from '@/lib/settings';

const send = (m: Message) => chrome.runtime.sendMessage(m) as Promise<Session>;
const toTab = async (m: Message) => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tab?.id) chrome.tabs.sendMessage(tab.id, m).catch(() => {});
};

// What each tool is for, in one line. Shown right under its switch.
const TOOLS = [
  { key: 'ruler', label: 'Reading ruler', why: 'Lights the line you are on and dims the rest, so you stop losing your place.' },
  { key: 'bionic', label: 'Bionic reading', why: 'Bolds the start of each word to give your eye an anchor on dense text.' },
  { key: 'typography', label: 'Dyslexia-friendly text', why: 'Clearer font, wider letter and line spacing, no justified gaps.' },
] as const;

export default function App() {
  const [cfg, setCfg] = useState<Settings>(DEFAULTS);
  const [s, setS] = useState<Session>(EMPTY_SESSION);

  useEffect(() => {
    getSettings().then(setCfg);
    const pull = () => send({ type: 'get' }).then(setS);
    pull();
    const id = setInterval(pull, 2000); // the score decays, so keep the meter honest
    chrome.storage.onChanged.addListener(pull);
    return () => {
      clearInterval(id);
      chrome.storage.onChanged.removeListener(pull);
    };
  }, []);

  const save = (patch: Partial<Settings>) => {
    setCfg((c) => ({ ...c, ...patch }));
    setSettings(patch);
  };
  // Turning a tool on while Focus Mode is off turns Focus Mode on, so you see what it does.
  const tool = (patch: Partial<Settings>, on: boolean) => {
    save(patch);
    if (on && !s.focus) send({ type: 'focus', on: true }).then(setS);
  };

  const score = Math.round(s.score);
  const timerLeft = Math.max(0, s.timerEndsAt - Date.now());
  const level = score >= cfg.threshold ? 'High' : score >= cfg.threshold / 2 ? 'Rising' : 'Calm';
  const minutes = Math.round(s.focusMinutes + (s.focusSince ? (Date.now() - s.focusSince) / 60000 : 0));

  return (
    <main>
      <header className="top">
        <span className="brand"><img src="/icon/32.png" alt="" width={22} height={22} />SynFlow</span>
        <button className={`switch ${s.focus ? 'on' : ''}`} role="switch" aria-checked={s.focus}
          onClick={() => send({ type: 'focus', on: !s.focus }).then(setS)}>
          <span>{s.focus ? 'Focus on' : 'Focus off'}</span><i />
        </button>
      </header>

      <section className="meter" aria-label="Fatigue score">
        <div className="row">
          <span>Fatigue</span>
          <strong>{score}<small> / 100 · {level}</small></strong>
        </div>
        <div className="bar"><i style={{ transform: `scaleX(${score / 100})` }} /><b style={{ left: `${cfg.threshold}%` }} /></div>
        <p className="hint">Fast tab-hopping and jumpy scrolling raise it. Past {cfg.threshold}, Focus Mode turns on{cfg.auto ? '' : ' (auto is off)'}.</p>
      </section>

      <section>
        <h2>{s.focus ? 'Focus Mode is on. Switch tools:' : 'Tools (turning one on starts Focus Mode)'}</h2>
        {TOOLS.map((t) => (
          <Toggle key={t.key} label={t.label} why={t.why} on={cfg[t.key]} set={(v) => tool({ [t.key]: v }, v)} />
        ))}
        <div className="tints" role="radiogroup" aria-label="Screen tint">
          <span className="why">Tint: softens white glare</span>
          {(['off', ...Object.keys(TINTS)] as Tint[]).map((t) => (
            <button key={t} role="radio" aria-checked={cfg.tint === t} title={t}
              className={`swatch ${t}`} onClick={() => tool({ tint: t }, t !== 'off')}><span>{t}</span></button>
          ))}
        </div>
      </section>

      <section>
        <button className="wide" onClick={() => toTab({ type: 'read-aloud' })}>
          <strong>Read this page aloud</strong>
          <span className="why">Starts at your selection or the top of the screen. Each word lights up as it is spoken. Alt+Shift+R</span>
        </button>
      </section>

      <section>
        <h2>Micro-burst</h2>
        {timerLeft > 0 ? (
          <div className="row">
            <span>{Math.ceil(timerLeft / 60000)} min left</span>
            <button className="ghost" onClick={() => send({ type: 'timer', minutes: 0 }).then(setS)}>Stop</button>
          </div>
        ) : (
          <div className="chips">
            {[10, 12, 15].map((m) => (
              <button key={m} className="chip" onClick={() => send({ type: 'timer', minutes: m }).then(setS)}>{m} min</button>
            ))}
          </div>
        )}
        <Toggle label="Distraction shield" why="During a burst, YouTube, Instagram and other sites on your list wait behind a screen." on={cfg.shield} set={(v) => save({ shield: v })} />
      </section>

      <section>
        <Toggle label="Turn on by itself" why="Let the fatigue score switch Focus Mode on for you." on={cfg.auto} set={(v) => save({ auto: v })} />
        <label className="slider">
          <span>Threshold <strong>{cfg.threshold}</strong></span>
          <input type="range" min={20} max={95} step={5} value={cfg.threshold}
            onChange={(e) => save({ threshold: Number(e.target.value) })} />
        </label>
      </section>

      <p className="today">Today: {minutes} focused min · {s.bursts} bursts · {s.switches} tab changes</p>

      <footer>
        <button className="ghost" onClick={() => send({ type: 'reset' }).then(setS)}>Reset score</button>
        <button className="ghost" onClick={() => chrome.runtime.openOptionsPage()}>Settings</button>
      </footer>
    </main>
  );
}

function Toggle({ label, why, on, set }: { label: string; why?: string; on: boolean; set: (v: boolean) => void }) {
  return (
    <button className="toggle" role="switch" aria-checked={on} onClick={() => set(!on)}>
      <span><span className="label">{label}</span>{why && <span className="why">{why}</span>}</span><i className={on ? 'on' : ''} />
    </button>
  );
}
