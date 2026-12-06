// The fatigue score. It rises on signs of lost focus (fast tab hopping, bursts of
// scrolling up and down) and falls back on its own while you settle into a page.

export const RULES = {
  rapidSwitchMs: 3000, // a tab change within 3s of the last one counts as a hop
  switchPenalty: 12,
  scrollPenalty: 6, // one erratic scroll burst reported by a page
  decayPerMinute: 8, // calm time pulls the score back down
  max: 100,
};

export function decayed(score: number, since: number, now = Date.now()) {
  const minutes = Math.max(0, now - since) / 60000;
  return Math.max(0, score - minutes * RULES.decayPerMinute);
}

export function bump(score: number, since: number, amount: number, now = Date.now()) {
  return Math.min(RULES.max, decayed(score, since, now) + amount);
}

/** Scroll burst detector used in pages: many direction changes in a short window. */
export function createScrollWatch(onBurst: () => void) {
  let lastY = window.scrollY;
  let lastDir = 0;
  let flips: number[] = [];
  return () => {
    const y = window.scrollY;
    const dir = Math.sign(y - lastY);
    lastY = y;
    if (!dir || dir === lastDir) return;
    lastDir = dir;
    const now = Date.now();
    flips = flips.filter((t) => now - t < 4000);
    flips.push(now);
    if (flips.length >= 6) {
      flips = [];
      onBurst();
    }
  };
}
