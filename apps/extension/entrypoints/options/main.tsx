import { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import { DEFAULTS, getSettings, setSettings, type Settings } from '@/lib/settings';
import '../popup/style.css';
import './options.css';

function Options() {
  const [cfg, setCfg] = useState<Settings>(DEFAULTS);
  const [saved, setSaved] = useState(false);
  useEffect(() => void getSettings().then(setCfg), []);

  const field = (key: 'apiKey' | 'apiBase' | 'model', label: string, type = 'text', hint?: string) => (
    <label>
      <span>{label}</span>
      <input type={type} value={cfg[key]} spellCheck={false} autoComplete="off"
        onChange={(e) => setCfg({ ...cfg, [key]: e.target.value })} />
      {hint && <small>{hint}</small>}
    </label>
  );

  return (
    <main className="options">
      <h1>SynFlow settings</h1>
      <p>Focus Mode, the ruler, bionic reading, read aloud, tints, timers and the shield all run on this computer with no account and no key.
        Simplify sends only the text you highlight to the API you set here.</p>
      <form onSubmit={async (e) => {
        e.preventDefault();
        await setSettings({ apiKey: cfg.apiKey.trim(), apiBase: cfg.apiBase.trim(), model: cfg.model.trim(), blocklist: cfg.blocklist, voiceRate: cfg.voiceRate });
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      }}>
        {field('apiKey', 'API key', 'password', 'Stored only in this browser profile.')}
        {field('apiBase', 'API base URL', 'url', 'Any OpenAI-compatible endpoint. Default: https://api.openai.com/v1')}
        {field('model', 'Model')}
        <label>
          <span>Distraction shield sites</span>
          <textarea rows={4} value={cfg.blocklist.join('\n')} spellCheck={false}
            onChange={(e) => setCfg({ ...cfg, blocklist: e.target.value.split(/[\s,]+/).map((d) => d.trim().replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '')).filter(Boolean) })} />
          <small>One site per line. While a micro-burst runs, these wait behind a screen you can still click through.</small>
        </label>
        <label>
          <span>Read-aloud speed <strong>{cfg.voiceRate.toFixed(2)}×</strong></span>
          <input type="range" min={0.6} max={1.4} step={0.05} value={cfg.voiceRate} onChange={(e) => setCfg({ ...cfg, voiceRate: Number(e.target.value) })} />
          <small>Read aloud uses the voices already on your computer. Nothing is sent anywhere.</small>
        </label>
        <button className="chip" type="submit">{saved ? 'Saved' : 'Save'}</button>
      </form>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(<Options />);
