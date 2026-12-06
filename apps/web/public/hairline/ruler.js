/**
 * Ruler: a page of seven text lines lying on a sheet. The line under the
 * pointer rises into a reading ruler, two rails that slide to hold it, while
 * every other line sinks flat into the page, the way Focus Mode quiets what
 * you are not reading. The slider is how high the read line lifts.
 */
const {
  Cam, fit, proj, facing, rings, prism, tween, tset, tval, tdone,
  disposer, mk, solid, put, pointer, register,
} = HL;

const W = 130, D = 150, BASE = 6, T = 3, N = 7, GAP = 19, Y0 = 16;
const LEN = [104, 92, 110, 70, 98, 86, 54];                 // ragged right, like real prose
const lineY = (i) => Y0 + i * GAP;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let lift = value;

  const C = Cam(45, 0.5, 1.75);
  fit(C, [[-6, -6, 0], [W + 6, D + 6, 0], [W + 6, -6, 0], [-6, D + 6, 0], [W, 0, BASE + T + 26], [0, D, BASE + T + 26]], 200, 170);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);

  const [sRing, sInner] = rings(-6, -6, W + 6, D + 6, 8, 2);
  put(solid(g), prism(P, front, sRing, sInner, 0, BASE));

  const lines = [];
  for (let i = 0; i < N; i++) {
    const [r, ir] = rings(12, lineY(i) - 4, 12 + LEN[i], lineY(i) + 4, 4, 1.2);
    lines.push({ s: solid(g), r, ir, top: tween(BASE + T), last: -1 });
  }
  // the ruler: two rails that hug the read line from either side
  const rails = [0, 1].map(() => ({ s: solid(g), last: "" }));
  const railY = tween(lineY(2)), railZ = tween(BASE + T + 6);

  function drawLine(i, top) {
    const L = lines[i];
    if (L.last === top) return;
    L.last = top;
    put(L.s, prism(P, front, L.r, L.ir, BASE, top));
  }
  function drawRails(y, z) {
    const key = y.toFixed(2) + "|" + z.toFixed(2);
    if (rails[0].last === key) return;
    rails.forEach((rl, k) => {
      rl.last = key;
      const yy = k ? y + 10 : y - 13;
      const [r, ir] = rings(2, yy, W - 2, yy + 3, 1.5, 0.6);
      put(rl.s, prism(P, front, r, ir, z, z + 2));
    });
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    lines.forEach((L, i) => { drawLine(i, tval(L.top, now)); if (!tdone(L.top, now)) moving = true; });
    drawRails(tval(railY, now), tval(railZ, now));
    if (!tdone(railY, now) || !tdone(railZ, now)) moving = true;
    return moving;
  });
  bag.add(B.unregister);

  // Hit test against each line's rest centre (rule 01), nearest in screen space.
  const centres = lines.map((_, i) => P(12 + LEN[i] / 2, lineY(i), BASE + T));
  function hit([x, y]) {
    let best = -1, d = 34;
    centres.forEach((c, i) => { const dd = Math.hypot(x - c[0], (y - c[1]) * 1.6); if (dd < d) { d = dd; best = i; } });
    return best;
  }

  let act = -2;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : 2;
    act = a;
    const lit = a < 0 ? 2 : a;                                  // at rest the ruler holds line 3
    lines.forEach((L, i) => {
      const top = a < 0 ? BASE + T : i === a ? BASE + T + lift : BASE + 0.6;
      tset(L.top, top, now, Math.abs(i - from) * 35);
      L.s.sil.classList.toggle("hi", i === lit);
    });
    tset(railY, lineY(lit), now, 0);
    tset(railZ, (a < 0 ? BASE + T : BASE + T + lift) + 3, now, 0);
    rails.forEach((rl) => rl.s.sil.classList.toggle("hi", a >= 0));
    read.textContent = a < 0 ? "rest" : `line ${a + 1} of ${N}`;
    B.wake();
  }
  setActive(-1);

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { lift = v; }, destroy: bag.dispose };
}

hairline({
  name: "ruler",
  means: "A page of text lines; point at one and it rises into the reading ruler while the rest sink flat.",
  rules: [1, 2, 5, 10],
  range: [6, 10, 14],
  tour: [[270, 120], [228, 145], [175, 164], [102, 174]],
  mount,
});
