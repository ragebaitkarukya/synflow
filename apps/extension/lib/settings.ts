// Everything SynFlow keeps lives in chrome.storage on this device. Nothing is sent anywhere
// except the text you choose to simplify, and only when you have added your own API key.

export type Tint = 'off' | 'peach' | 'mint' | 'sage' | 'sky';

export interface Settings {
  auto: boolean; // turn Focus Mode on by itself when the fatigue score crosses the threshold
  threshold: number; // 0-100
  tint: Tint;
  ruler: boolean;
  bionic: boolean;
  typography: boolean;
  timerMinutes: number;
  shield: boolean; // pause distracting sites while a micro-burst runs
  blocklist: string[];
  voiceRate: number; // read-aloud speed, 0.6-1.4
  apiKey: string;
  apiBase: string; // any OpenAI-compatible endpoint
  model: string;
}

export interface Session {
  focus: boolean; // Focus Mode on or off, shared by every tab
  score: number;
  scoreAt: number; // when the score was last written, for decay
  switches: number;
  timerEndsAt: number; // 0 when no burst is running
  timerTotal: number;
  focusSince: number; // when Focus Mode last turned on, 0 when off
  day: string; // the stats below reset each day
  focusMinutes: number;
  bursts: number;
}

export const DEFAULTS: Settings = {
  auto: true,
  threshold: 60,
  tint: 'peach',
  ruler: true,
  bionic: true,
  typography: false,
  timerMinutes: 12,
  shield: true,
  blocklist: ['youtube.com', 'instagram.com', 'x.com', 'twitter.com', 'reddit.com', 'facebook.com', 'netflix.com', 'tiktok.com'],
  voiceRate: 0.95,
  apiKey: '',
  apiBase: 'https://api.openai.com/v1',
  model: 'gpt-4o-mini',
};

export const EMPTY_SESSION: Session = {
  focus: false,
  score: 0,
  scoreAt: Date.now(),
  switches: 0,
  timerEndsAt: 0,
  timerTotal: 0,
  focusSince: 0,
  day: '',
  focusMinutes: 0,
  bursts: 0,
};

export const TINTS: Record<Exclude<Tint, 'off'>, string> = {
  peach: 'rgba(255, 196, 150, 0.16)',
  mint: 'rgba(160, 230, 200, 0.16)',
  sage: 'rgba(190, 215, 160, 0.18)',
  sky: 'rgba(170, 205, 245, 0.16)',
};

export async function getSettings(): Promise<Settings> {
  const s = await chrome.storage.local.get({ ...DEFAULTS } as Record<string, unknown>);
  return s as unknown as Settings;
}

export async function setSettings(patch: Partial<Settings>) {
  await chrome.storage.local.set(patch);
}

export async function getSession(): Promise<Session> {
  const s = await chrome.storage.local.get({ session: EMPTY_SESSION });
  return { ...EMPTY_SESSION, ...(s.session as Session) };
}

export async function setSession(patch: Partial<Session>) {
  const cur = await getSession();
  const next = { ...cur, ...patch };
  await chrome.storage.local.set({ session: next });
  return next;
}

export type Message =
  | { type: 'get' }
  | { type: 'scroll-burst' }
  | { type: 'focus'; on: boolean }
  | { type: 'timer'; minutes: number }
  | { type: 'reset' }
  | { type: 'read-aloud' }
  | { type: 'stop-reading' }
  | { type: 'simplify'; text: string }
  | { type: 'simplify-result'; ok: boolean; text: string };
