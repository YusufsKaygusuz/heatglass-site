// Live inside view: Heatglass's own drawing (InsideView.swift) ported to a canvas, driven by a load simulation.
// Geometry comes from the app (inside-layout.js). Colours, heat map, fan blades and tags follow the app's code.
(() => {
  const L = window.HEATGLASS_LAYOUT;
  const root = document.querySelector("[data-sim]");
  if (!L || !root) return;
  const canvas = root.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const slider = document.querySelector("[data-sim-load]");
  const out = document.querySelector("[data-sim-out]");
  const presets = [...document.querySelectorAll("[data-sim-preset]")];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");

  // ---- Heat scale (HeatPalette.swift) ----
  const STOPS = [[30, .22, .54, .87], [45, .11, .62, .46], [60, .94, .75, .20], [75, .94, .48, .16], [88, .89, .27, .25], [100, .62, .10, .25]];
  function heat(t) {
    if (t <= STOPS[0][0]) return STOPS[0].slice(1);
    for (let i = 1; i < STOPS.length; i++) if (t <= STOPS[i][0]) {
      const a = STOPS[i - 1], b = STOPS[i], f = (t - a[0]) / (b[0] - a[0]);
      return [a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f, a[3] + (b[3] - a[3]) * f];
    }
    return STOPS[STOPS.length - 1].slice(1);
  }
  const css = (c, a = 1) => `rgba(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)},${a})`;

  // ---- Load model (a demonstration, not a measurement) ----
  // Idle values are this Mac's real readings at rest; "heavy" values are typical of an M4 Pro under full load.
  const MODEL = {
    performanceCores: [40, 99, 1.4], efficiencyCores: [44, 83, 1.6], gpu: [40, 90, 1.6], chip: [35, 87, 1.8],
    power: [48, 75, 2.4], ssd: [28, 46, 5], wifi: [32, 42, 6], charger: [30, 40, 6],
    battery: [27, 35, 9], leftSide: [29, 39, 7], rightSide: [29, 39, 7],
  };   // [idle °C, heavy °C, time constant s]
  const FAN_MIN = L.fanLimits?.[0]?.[0] ?? 2317, FAN_MAX = L.fanLimits?.[0]?.[1] ?? 7826;
  const FAN_ON = 76, FAN_OFF = 71, FAN_FULL = 99;  // °C on the hottest chip area

  const temps = {};
  for (const k in MODEL) temps[k] = MODEL[k][0];
  let load = 0.12, autoplay = !reduce.matches, autoT = 0;
  let fanOn = false, rpm = 0, omega = 0;
  const angles = L.fans.map((_, i) => i * 0.37);
  let lang = document.documentElement.lang === "tr" ? "tr" : "en";

  const chipTemp = () => Math.max(temps.performanceCores, temps.efficiencyCores, temps.gpu, temps.chip);

  function step(dt) {
    if (autoplay) {
      autoT += dt;
      // A slow, smooth cycle: idle → heavy → idle every 20 s.
      load = 0.5 - 0.44 * Math.cos((autoT / 20) * 2 * Math.PI);
      slider.value = Math.round(load * 100);
    }
    const shaped = Math.pow(load, 1.25);
    for (const k in MODEL) {
      const [lo, hi, tau] = MODEL[k];
      const target = lo + (hi - lo) * shaped;
      temps[k] += (target - temps[k]) * (1 - Math.exp(-dt / tau));
    }
    const tc = chipTemp();
    if (!fanOn && tc >= FAN_ON) fanOn = true;
    if (fanOn && tc <= FAN_OFF) fanOn = false;
    const rpmTarget = fanOn ? FAN_MIN + (FAN_MAX - FAN_MIN) * Math.min(1, Math.max(0, (tc - FAN_ON) / (FAN_FULL - FAN_ON))) : 0;
    if (fanOn && rpm < FAN_MIN) rpm = FAN_MIN;          // real fans start at their minimum speed
    rpm += (rpmTarget - rpm) * (1 - Math.exp(-dt / 1.2));
    if (!fanOn && rpm < FAN_MIN) rpm = 0;
    // On-screen turns per second. Capped below the point where 15 blades would strobe at 60 fps.
    const omegaTarget = rpm > 0 ? 0.55 + 1.25 * (rpm - FAN_MIN) / (FAN_MAX - FAN_MIN) : 0;
    omega += (omegaTarget - omega) * (1 - Math.exp(-dt / (omegaTarget > omega ? 0.6 : 1.4)));
    if (omega < 0.004) omega = 0;
    if (!reduce.matches) for (let i = 0; i < angles.length; i++) angles[i] = (angles[i] + omega * dt * 2 * Math.PI) % (2 * Math.PI);
    out.textContent = `${Math.round(load * 100)}%`;
  }

  // ---- Heat map (HeatmapRenderer: inverse distance weighting) ----
  const HW = 120, HH = Math.max(1, Math.round(HW / L.baseAspect));
  const heatCanvas = document.createElement("canvas");
  heatCanvas.width = HW; heatCanvas.height = HH;
  const hctx = heatCanvas.getContext("2d");
  const heatImg = hctx.createImageData(HW, HH);
  const anchorList = Object.entries(L.anchors);
  function renderHeat() {
    const pts = [];
    for (const [region, list] of anchorList) {
      const t = temps[region]; if (t == null) continue;
      for (const p of list) pts.push([p[0], p[1], t]);
    }
    const coolest = Math.min(...pts.map(p => p[2]));
    for (const c of [[0, 0], [1, 0], [0, 1], [1, 1]]) pts.push([c[0], c[1], coolest - 2]);
    const half = L.falloff / 2, a = L.baseAspect, d = heatImg.data;
    for (let py = 0; py < HH; py++) {
      const y = (py + 0.5) / HH;
      for (let px = 0; px < HW; px++) {
        const x = (px + 0.5) / HW;
        let ws = 0, ts = 0;
        for (const p of pts) {
          const dx = (x - p[0]) * a, dy = y - p[1];
          const w = Math.pow(dx * dx + dy * dy + 0.0004, -half);
          ws += w; ts += w * p[2];
        }
        const t = ts / ws, c = heat(t);
        const alpha = 0.28 + 0.62 * Math.min(1, Math.max(0, (t - 30) / 45));
        const i = (py * HW + px) * 4;
        d[i] = c[0] * 255; d[i + 1] = c[1] * 255; d[i + 2] = c[2] * 255; d[i + 3] = alpha * 255;
      }
    }
    hctx.putImageData(heatImg, 0, 0);
  }

  // ---- Drawing (InsideView.swift) ----
  let W = 0, H = 0, u = 1;   // css size and stroke unit (the app draws at about 700 pt)
  function rr(x, y, w, h, r) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  }
  const R = r => [r[0] * W, r[1] * H, r[2] * W, r[3] * H];
  const P = p => [p[0] * W, p[1] * H];

  function drawPart(part) {
    const [x, y, w, h] = R(part.rect), edge = "rgba(255,255,255,0.14)";
    rr(x, y, w, h, part.corner * W);
    const fill = c => { ctx.fillStyle = c; ctx.fill(); };
    const stroke = (c, lw, dash) => { ctx.strokeStyle = c; ctx.lineWidth = lw * u; ctx.setLineDash(dash ? dash.map(v => v * u) : []); ctx.stroke(); ctx.setLineDash([]); };
    switch (part.kind) {
      case "board": fill("rgba(13,20,18,0.62)"); stroke(edge, 0.6); break;
      case "spreader": fill("rgba(89,89,89,0.18)"); stroke("rgba(255,255,255,0.1)", 0.6, [3, 2]); break;
      case "shield": fill("rgba(0,0,0,0.45)"); stroke(edge, 0.8); break;
      case "die": fill("rgba(0,0,0,0.35)"); stroke("rgba(255,255,255,0.28)", 1); break;
      case "chip": fill("rgba(0,0,0,0.6)"); stroke(edge, 0.6); break;
      case "heatsink": {
        fill("rgba(0,0,0,0.55)");
        ctx.beginPath();
        const stepX = Math.max(2 * u, W * 0.005);
        for (let fx = x + 2 * u; fx < x + w - u; fx += stepX) { ctx.moveTo(fx, y + 2 * u); ctx.lineTo(fx, y + h - 2 * u); }
        ctx.strokeStyle = "rgba(255,255,255,0.13)"; ctx.lineWidth = 0.6 * u; ctx.stroke();
        break;
      }
      case "battery": fill("rgba(0,0,0,0.42)"); stroke("rgba(255,255,255,0.18)", 0.8); break;
      case "strap": fill("rgba(0,0,0,0.75)"); break;
      case "connector": {
        fill("rgba(140,84,51,0.75)");
        ctx.fillStyle = "rgba(217,140,89,0.8)";
        for (let px = x + w * 0.12; px < x + w - w * 0.1; px += w * 0.2) ctx.fillRect(px, y + 2 * u, w * 0.12, h - 4 * u);
        break;
      }
      case "speaker": fill("rgba(0,0,0,0.7)"); stroke(edge, 0.6); break;
      case "port": fill("rgb(140,140,140)"); break;
    }
  }

  function drawPipe() {
    const pts = L.heatPipe.map(P);
    if (pts.length < 2) return;
    ctx.beginPath(); ctx.moveTo(...pts[0]);
    for (let i = 1; i < pts.length - 1; i++) {
      const mid = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2];
      ctx.quadraticCurveTo(pts[i][0], pts[i][1], mid[0], mid[1]);
    }
    ctx.lineTo(...pts[pts.length - 1]);
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.strokeStyle = "rgba(0,0,0,0.7)"; ctx.lineWidth = W * 0.034; ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.12)"; ctx.lineWidth = u; ctx.stroke();
  }

  // 15 curved blades (FanBladesView.bladePath), turning clockwise like the app.
  function drawBlades(cx, cy, r, angle, alpha) {
    ctx.beginPath();
    for (let i = 0; i < 15; i++) {
      const a = angle + (i / 15) * 2 * Math.PI;
      const pt = (b, k) => [cx + Math.cos(b) * r * k, cy + Math.sin(b) * r * k];
      ctx.moveTo(...pt(a, 0.46));
      const c = pt(a + 0.05, 0.85), e = pt(a + 0.55, 0.95);
      ctx.quadraticCurveTo(c[0], c[1], e[0], e[1]);
    }
    ctx.strokeStyle = `rgba(255,255,255,${alpha})`; ctx.lineWidth = 1.1 * u; ctx.lineCap = "round"; ctx.stroke();
  }
  function drawRotor(i, fan) {
    const [cx, cy] = P(fan.center), r = fan.radius * W;
    const spinning = rpm > 0 || omega > 0;
    const base = spinning ? 0.5 : 0.3;
    // A light motion trail when the fan is fast: two fainter copies just behind the blades.
    const trail = Math.min(0.09, omega * 0.045);
    if (trail > 0.004) { drawBlades(cx, cy, r, angles[i] - trail * 2, base * 0.22); drawBlades(cx, cy, r, angles[i] - trail, base * 0.45); }
    drawBlades(cx, cy, r, angles[i], base);
    // Hub: radius 0.42 of the fan, lit from the top left.
    const hr = r * 0.42, x0 = cx - hr, y0 = cy - hr, d = hr * 2;
    const g = ctx.createRadialGradient(x0 + d * 0.35, y0 + d * 0.35, 0, x0 + d * 0.35, y0 + d * 0.35, d * 0.7);
    g.addColorStop(0, "rgb(217,217,217)"); g.addColorStop(0.5, "rgb(128,128,128)"); g.addColorStop(1, "rgb(77,77,77)");
    ctx.beginPath(); ctx.arc(cx, cy, hr, 0, 2 * Math.PI);
    ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = "rgba(0,0,0,0.4)"; ctx.lineWidth = 0.8 * u; ctx.stroke();
  }

  const fontStack = '"Geist", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
  function drawTag(px, py, title, label, temp) {
    // Text keeps a readable size on small screens; the drawing itself scales freely.
    const k = Math.min(1.25, Math.max(0.82, u)), fs = 11 * k;
    ctx.font = `500 ${fs}px ${fontStack}`;
    const tw1 = ctx.measureText(title + "  ").width;
    ctx.font = `600 ${fs}px ${fontStack}`;
    const tw2 = ctx.measureText(label).width;
    const th = fs * 1.2, dot = temp == null ? 0 : 12 * k;
    const bw = tw1 + tw2 + dot + 16 * k, bh = th + 8 * k;
    const bx = px - (tw1 + tw2 + dot) / 2 - 8 * k, by = py - th / 2 - 4 * k;
    rr(bx, by, bw, bh, bh / 2);
    ctx.fillStyle = "rgba(0,0,0,0.62)"; ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.12)"; ctx.lineWidth = 0.5 * k; ctx.stroke();
    if (temp != null) {
      ctx.beginPath(); ctx.arc(bx + 8 * k + 3.5 * k, py, 3.5 * k, 0, 2 * Math.PI);
      ctx.fillStyle = css(heat(temp)); ctx.fill();
    }
    ctx.textBaseline = "middle";
    ctx.font = `500 ${fs}px ${fontStack}`; ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.fillText(title, bx + 8 * k + dot, py + 0.5 * k);
    ctx.font = `600 ${fs}px ${fontStack}`; ctx.fillStyle = "#fff";
    ctx.fillText(label, bx + 8 * k + dot + tw1, py + 0.5 * k);
  }

  const words = {
    en: { stopped: "stopped", rpm: "rpm" },
    tr: { stopped: "duruyor", rpm: "dev/dk" },
  };

  function draw() {
    ctx.clearRect(0, 0, W, H);
    // 1) Case and tub
    rr(0, 0, W, H, W * L.caseCorner); ctx.fillStyle = "rgb(51,54,59)"; ctx.fill();
    const inset = W * 0.01, tubR = W * Math.max(0.004, L.caseCorner - 0.008);
    // 2) Heat map under the parts, clipped to the tub
    ctx.save();
    rr(inset, inset, W - 2 * inset, H - 2 * inset, tubR); ctx.fillStyle = "rgb(18,19,22)"; ctx.fill(); ctx.clip();
    ctx.globalAlpha = 0.95; ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
    ctx.drawImage(heatCanvas, 0, 0, W, H);
    ctx.restore();
    // 3) Parts
    for (const p of L.parts) if (p.kind === "spreader" || p.kind === "board") drawPart(p);
    for (const h of L.housings) { const [x, y, w, hh] = R(h); rr(x, y, w, hh, W * 0.03); ctx.fillStyle = "rgba(0,0,0,0.55)"; ctx.fill(); }
    for (const f of L.fans) { const [cx, cy] = P(f.center); ctx.beginPath(); ctx.arc(cx, cy, f.radius * W * 1.22, 0, 2 * Math.PI); ctx.fillStyle = "rgba(0,0,0,0.55)"; ctx.fill(); }
    for (const p of L.parts) if (p.kind !== "spreader" && p.kind !== "board") drawPart(p);
    drawPipe();
    for (const f of L.fans) {
      const [cx, cy] = P(f.center), r = f.radius * W;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI);
      ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.16)"; ctx.lineWidth = 0.8 * u; ctx.stroke();
    }
    L.fans.forEach((f, i) => drawRotor(i, f));
    // 4) Hottest spot
    let hottest = null;
    for (const k in temps) if (L.anchors[k] && (!hottest || temps[k] > temps[hottest])) hottest = k;
    if (hottest) {
      const [cx, cy] = P(L.anchors[hottest][0]), r = W * 0.03;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI);
      ctx.setLineDash([4 * u, 3 * u]); ctx.strokeStyle = "rgba(255,255,255,0.9)"; ctx.lineWidth = 1.5 * u; ctx.stroke(); ctx.setLineDash([]);
    }
    // 5) Tags
    for (const [region, p] of Object.entries(L.tags)) {
      const t = region === "chip" ? chipTemp() : temps[region];
      if (t == null) continue;
      const [x, y] = P(p);
      const name = L.names[region]?.[lang] ?? window.HEATGLASS_I18N?.[lang]?.inside?.names?.[region] ?? L.names[region]?.en ?? region;
      drawTag(x, y, name, `${Math.round(t)}°`, t);
    }
    const w = words[lang] ?? window.HEATGLASS_I18N?.[lang]?.inside ?? words.en;
    L.fans.forEach((f, i) => {
      const label = rpm > 0 ? `${Math.round(rpm / 10) * 10} ${w.rpm}` : w.stopped;
      const [x, y] = P([f.center[0], 0.11]);
      drawTag(x, y, `Fan ${i + 1}`, label, null);
    });
  }

  // ---- Sizing ----
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    W = root.clientWidth; H = W / L.baseAspect;
    u = W / 700;
    canvas.style.height = `${H}px`;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }
  new ResizeObserver(resize).observe(root);

  // ---- Loop: runs only while visible ----
  let visible = false, last = 0, raf = 0, heatTimer = 0;
  function frame(now) {
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    step(dt);
    heatTimer += dt;
    if (heatTimer > 1 / 30) { renderHeat(); heatTimer = 0; }   // the heat map changes slowly; 30 updates a second is plenty
    draw();
    raf = visible ? requestAnimationFrame(frame) : 0;
  }
  function start() { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }, { rootMargin: "120px" }).observe(root);

  // ---- Controls ----
  function setPressed(active) { presets.forEach(b => b.setAttribute("aria-pressed", String(b === active))); }
  slider.addEventListener("input", () => {
    autoplay = false; load = slider.value / 100;
    setPressed(null); out.textContent = `${slider.value}%`; start();
  });
  presets.forEach(b => b.addEventListener("click", () => {
    const v = b.dataset.simPreset;
    if (v === "auto") { autoplay = true; autoT = Math.acos(Math.min(1, Math.max(-1, (0.5 - load) / 0.44))) / (2 * Math.PI) * 20; }
    else { autoplay = false; load = Number(v) / 100; slider.value = v; }
    setPressed(b); start();
  }));
  if (!autoplay) { load = 0.3; slider.value = 30; setPressed(presets.find(b => b.dataset.simPreset === "30") || null); }

  window.HeatglassInside = { setLang(l) { lang = l || "en"; draw(); } };
  renderHeat();
  (document.fonts?.ready ?? Promise.resolve()).then(() => { renderHeat(); resize(); });
  root.classList.add("is-live");
})();
