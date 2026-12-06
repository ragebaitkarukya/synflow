/**
 * Burst: a dial of fifteen pegs, one per minute, standing on a round plate.
 * Point round the dial to set a micro-burst: the pegs up to that minute rise
 * and the last one lights, the rest stay down. The slider is how far a set
 * peg rises.
 */
const {
  Cam, fit, proj, facing, rings, prism, tween, tset, tval, tdone,
  disposer, mk, solid, put, pointer, register,
} = HL;

const N = 15, CX = 70, CY = 70, R = 54, BASE = 6, PEG = 6.5, LOW = 5;
const at = (k) => {
  const a = -Math.PI / 2 + (k / N) * Math.PI * 2;
  return [CX + Math.cos(a) * R, CY + Math.sin(a) * R];
};

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let lift = value;

  const C = Cam(45, 0.5, 1.75);
  fit(C, [[0, 0, 0], [140, 140, 0], [140, 0, 0], [0, 140, 0], [CX, CY, BASE + LOW + 26]], 230, 190);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);

  const [pRing, pInner] = rings(0, 0, 140, 140, 70, 2);
  put(solid(g), prism(P, front, pRing, pInner, 0, BASE));
  const [hRing, hInner] = rings(CX - 14, CY - 14, CX + 14, CY + 14, 14, 1.5);
  put(solid(g), prism(P, front, hRing, hInner, BASE, BASE + 3));

  // draw back pegs first so nearer ones paint over them
  const order = [...Array(N).keys()].sort((a, b) => at(a)[0] + at(a)[1] - (at(b)[0] + at(b)[1]));
  const pegs = [];
  order.forEach((k) => {
    const [x, y] = at(k);
    const [r, ir] = rings(x - PEG, y - PEG, x + PEG, y + PEG, 3, 1);
    pegs[k] = { s: solid(g), r, ir, top: tween(BASE + LOW), last: -1 };
  });

  const B = register(stage, (_dt, now) => {
    let moving = false;
    pegs.forEach((p) => {
      const t = tval(p.top, now);
      if (p.last !== t) { p.last = t; put(p.s, prism(P, front, p.r, p.ir, BASE, t)); }
      if (!tdone(p.top, now)) moving = true;
    });
    return moving;
  });
  bag.add(B.unregister);

  // Rule 01: aim against the rest pose. The angle round the projected centre picks the minute.
  const c = P(CX, CY, BASE);
  const marks = [...Array(N).keys()].map((k) => P(...at(k), BASE + LOW));
  function hit([x, y]) {
    if (Math.hypot(x - c[0], (y - c[1]) * 1.8) < 18) return -1;
    let best = -1, d = 1e9;
    marks.forEach((m, k) => {
      const dd = Math.hypot(x - m[0], y - m[1]);
      if (dd < d) { d = dd; best = k; }
    });
    return d < 70 ? best : -1;
  }

  let act = -2;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now();
    act = a;
    const n = a < 0 ? 10 : a + 1; // at rest the dial shows a 10 minute burst
    pegs.forEach((p, k) => {
      tset(p.top, k < n ? BASE + LOW + lift : BASE + LOW, now, Math.abs(k - (n - 1)) * 18);
      p.s.sil.classList.toggle("hi", k === n - 1);
    });
    read.textContent = a < 0 ? "rest" : `${n} min`;
    B.wake();
  }
  setActive(-1);

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { lift = v; }, destroy: bag.dispose };
}

hairline({
  name: "burst",
  means: "A dial of fifteen minute-pegs; point round it to set a focus burst and the pegs up to that minute rise.",
  rules: [1, 2, 5, 10],
  range: [12, 18, 24],
  tour: [[294, 187], [230, 277], [120, 220], [200, 140]],
  mount,
});
