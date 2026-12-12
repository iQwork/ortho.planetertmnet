import { TOPIC_STUDIOS } from "./studioSpecs.js";

const ACTIVE_STUDIOS = [];

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function safeRad(r) {
  const n = Number(r);
  if (!Number.isFinite(n)) return 0.5;
  return Math.max(0.5, n);
}

export const DRAW_HELPERS = {
  safeRad,
  clamp,
  drawDimmingLayer(ctx, vw, vh, alpha = 0.24) {
    ctx.save();
    ctx.fillStyle = "rgba(5, 16, 32, " + clamp(alpha, 0.05, 0.55) + ")";
    ctx.fillRect(0, 0, vw, vh);
    ctx.restore();
  },
  drawFocusAperture(ctx, cx, cy, radius, vw, vh, dimAlpha = 0.28) {
    const r = safeRad(radius);
    ctx.save();
    const grad = ctx.createRadialGradient(cx, cy, safeRad(r * 0.42), cx, cy, safeRad(r * 1.45));
    grad.addColorStop(0, "rgba(5, 16, 32, 0)");
    grad.addColorStop(0.58, "rgba(5, 16, 32, " + (dimAlpha * 0.45).toFixed(2) + ")");
    grad.addColorStop(1, "rgba(5, 16, 32, " + dimAlpha.toFixed(2) + ")");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, vw, vh);

    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(94, 234, 212, 0.45)";
    ctx.lineWidth = 1.6;
    ctx.setLineDash([6, 5]);
    ctx.stroke();
    ctx.restore();
  },
  drawSpotlight(ctx, cx, cy, r, color = "rgba(20, 184, 166, 0.25)") {
    const rad = safeRad(r);
    ctx.save();
    const g = ctx.createRadialGradient(cx, cy, safeRad(rad * 0.08), cx, cy, rad);
    g.addColorStop(0, color);
    g.addColorStop(1, "rgba(5, 16, 32, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  },
  drawFlowTrack(ctx, points, tNorm, color = "#38bdf8", dotCount = 3) {
    if (!Array.isArray(points) || points.length < 2) return;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.globalAlpha = 0.85;
    ctx.setLineDash([7, 5]);
    ctx.lineDashOffset = -tNorm * 40;

    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].x, points[i].y);
    }
    ctx.stroke();

    const segLengths = [];
    let totalLen = 0;
    for (let i = 0; i < points.length - 1; i++) {
      const dx = points[i + 1].x - points[i].x;
      const dy = points[i + 1].y - points[i].y;
      const len = Math.hypot(dx, dy);
      segLengths.push(len);
      totalLen += len;
    }

    if (totalLen > 1) {
      ctx.setLineDash([]);
      const count = Math.max(1, dotCount);
      for (let k = 0; k < count; k++) {
        const u = (tNorm + k / count) % 1;
        let targetDist = u * totalLen;
        let pt = points[0];
        let ang = 0;
        for (let s = 0; s < segLengths.length; s++) {
          if (targetDist <= segLengths[s] || s === segLengths.length - 1) {
            const frac = segLengths[s] > 0 ? clamp(targetDist / segLengths[s], 0, 1) : 0;
            pt = {
              x: points[s].x + (points[s + 1].x - points[s].x) * frac,
              y: points[s].y + (points[s + 1].y - points[s].y) * frac
            };
            ang = Math.atan2(points[s + 1].y - points[s].y, points[s + 1].x - points[s].x);
            break;
          }
          targetDist -= segLengths[s];
        }
        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.rotate(ang);
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.moveTo(6, 0);
        ctx.lineTo(-4, -4);
        ctx.lineTo(-4, 4);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }
    ctx.restore();
  },
  drawShockRings(ctx, cx, cy, tNorm, maxR = 42, color = "#f59e0b", count = 3) {
    const safeMax = safeRad(maxR);
    ctx.save();
    for (let i = 0; i < count; i++) {
      const phase = (tNorm + i / Math.max(1, count)) % 1;
      const r = safeRad(4 + phase * safeMax);
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = color;
      ctx.globalAlpha = clamp((1 - phase) * 0.78, 0.04, 0.85);
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }
    ctx.restore();
  },
  drawFixedGuide(ctx, x1, y1, x2, y2, label = "", color = "#5eead4") {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.setLineDash([]);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x1, y1, 3.5, 0, Math.PI * 2);
    ctx.arc(x2, y2, 3.5, 0, Math.PI * 2);
    ctx.fill();

    if (label) {
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2 - 10;
      this.drawCanvasPill(ctx, mx, my, label, "info");
    }
    ctx.restore();
  },
  drawFixedAngleArc(ctx, cx, cy, r, startDeg, endDeg, color = "#facc15", label = "") {
    const rad = safeRad(r);
    const a1 = (startDeg * Math.PI) / 180;
    const a2 = (endDeg * Math.PI) / 180;
    const ccw = endDeg < startDeg;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, rad, a1, a2, ccw);
    ctx.closePath();
    ctx.fillStyle = "rgba(250, 204, 21, 0.16)";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy, rad, a1, a2, ccw);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    if (label) {
      const mid = (a1 + a2) / 2;
      this.drawCanvasPill(
        ctx,
        cx + Math.cos(mid) * (rad + 18),
        cy + Math.sin(mid) * (rad + 18),
        label,
        "warn"
      );
    }
    ctx.restore();
  },
  drawOrbitPath(ctx, cx, cy, rx, ry, tNorm, color = "#5eead4") {
    const rX = safeRad(rx);
    const rY = safeRad(ry);
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, cy, rX, rY, 0, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 1.8;
    ctx.setLineDash([5, 4]);
    ctx.stroke();

    const ang = tNorm * Math.PI * 2;
    const bx = cx + Math.cos(ang) * rX;
    const by = cy + Math.sin(ang) * rY;
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#facc15";
    ctx.beginPath();
    ctx.arc(bx, by, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  },
  drawCanvasPill(ctx, x, y, text, tone = "info") {
    if (!text) return;
    const vw = ctx.canvas.width / (window.devicePixelRatio || 1);
    const vh = ctx.canvas.height / (window.devicePixelRatio || 1);
    ctx.save();
    ctx.font = "700 11px 'Plus Jakarta Sans', 'Cairo', sans-serif";
    const tw = ctx.measureText(text).width;
    const pw = tw + 16;
    const ph = 22;
    const px = clamp(x - pw / 2, 10, Math.max(10, vw - pw - 10));
    const py = clamp(y - ph / 2, 12, Math.max(12, vh - ph - 12));

    let bg = "rgba(8, 24, 48, 0.88)";
    let border = "rgba(56, 189, 248, 0.68)";
    let fg = "#e0f2fe";
    if (tone === "ok") {
      bg = "rgba(6, 40, 34, 0.88)";
      border = "rgba(52, 211, 153, 0.72)";
      fg = "#d1fae5";
    } else if (tone === "warn") {
      bg = "rgba(52, 28, 6, 0.9)";
      border = "rgba(251, 191, 36, 0.76)";
      fg = "#fef3c7";
    }

    ctx.fillStyle = bg;
    ctx.strokeStyle = border;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    if (typeof ctx.roundRect === "function") {
      ctx.roundRect(px, py, pw, ph, 6);
    } else {
      ctx.rect(px, py, pw, ph);
    }
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = fg;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, px + pw / 2, py + ph / 2 + 0.5);
    ctx.restore();
  }
};

export function highlightTopicTextByKeywords(topicId, keywords) {
  const topicEl = document.getElementById("topic-" + topicId);
  if (!topicEl || !Array.isArray(keywords) || !keywords.length) return false;

  topicEl.querySelectorAll(".ms-sync-flash, .mcq-source-flash, .hl-pair-active").forEach((el) => {
    el.classList.remove("ms-sync-flash", "mcq-source-flash", "hl-pair-active");
  });

  const normText = (s) => String(s || "").trim().toLowerCase().replace(/[\u2018\u2019]/g, "'");
  const keys = keywords.map((k) => normText(k)).filter(Boolean);
  if (!keys.length) return false;

  let scrollTarget = null;
  const marks = Array.from(topicEl.querySelectorAll("mark"));
  const hitMarks = marks.filter((mk) => {
    const txt = normText(mk.textContent);
    return keys.some((k) => txt.indexOf(k) !== -1);
  });

  if (hitMarks.length) {
    hitMarks.forEach((mk) => {
      mk.classList.add("ms-sync-flash");
      const pid = mk.getAttribute("data-pair");
      if (pid) {
        mk.closest(".segment-pair")
          ?.querySelectorAll('mark[data-pair="' + pid + '"]')
          .forEach((pairEl) => pairEl.classList.add("ms-sync-flash", "hl-pair-active"));
      }
    });
    scrollTarget = hitMarks[0];
  } else {
    const blocks = Array.from(topicEl.querySelectorAll(".en-block p, .en-block li, .iq-block p, .iq-block li"));
    const hitBlock = blocks.find((blk) => {
      const txt = normText(blk.textContent);
      return keys.some((k) => txt.indexOf(k) !== -1);
    });
    if (hitBlock) {
      hitBlock.classList.add("ms-sync-flash", "mcq-source-flash");
      scrollTarget = hitBlock;
    }
  }

  if (scrollTarget) {
    scrollTarget.scrollIntoView({ behavior: "smooth", block: "center" });
    return true;
  }
  return false;
}

export function cleanupAllStudios() {
  while (ACTIVE_STUDIOS.length) {
    const entry = ACTIVE_STUDIOS.pop();
    if (entry && typeof entry.destroy === "function") {
      entry.destroy();
    }
  }
  document.querySelectorAll(".visual-stage[data-studio-mounted='1']").forEach((el) => {
    el.removeAttribute("data-studio-mounted");
    el.innerHTML = "";
  });
}

function getGizmoPoint(gizmo, paramVal, vw, vh) {
  if (!gizmo) return null;
  const t = clamp(paramVal / 100, 0, 1);
  if (gizmo.type === "arc") {
    const cx = gizmo.cx * vw;
    const cy = gizmo.cy * vh;
    const rad = safeRad((gizmo.r || 0.14) * Math.min(vw, vh));
    const sDeg = gizmo.startDeg ?? -60;
    const eDeg = gizmo.endDeg ?? 60;
    const ang = ((sDeg + (eDeg - sDeg) * t) * Math.PI) / 180;
    return {
      x: cx + Math.cos(ang) * rad,
      y: cy + Math.sin(ang) * rad,
      cx,
      cy,
      rad
    };
  }
  if (gizmo.type === "radial") {
    const cx = gizmo.cx * vw;
    const cy = gizmo.cy * vh;
    const ang = ((gizmo.angleDeg ?? -35) * Math.PI) / 180;
    const minR = (gizmo.minR ?? 0.04) * Math.min(vw, vh);
    const maxR = (gizmo.maxR ?? 0.22) * Math.min(vw, vh);
    const r = safeRad(minR + (maxR - minR) * t);
    return {
      x: cx + Math.cos(ang) * r,
      y: cy + Math.sin(ang) * r,
      x1: cx + Math.cos(ang) * minR,
      y1: cy + Math.sin(ang) * minR,
      x2: cx + Math.cos(ang) * maxR,
      y2: cy + Math.sin(ang) * maxR
    };
  }
  const x1 = (gizmo.x1 ?? 0.25) * vw;
  const y1 = (gizmo.y1 ?? 0.5) * vh;
  const x2 = (gizmo.x2 ?? 0.75) * vw;
  const y2 = (gizmo.y2 ?? 0.5) * vh;
  return {
    x: x1 + (x2 - x1) * t,
    y: y1 + (y2 - y1) * t,
    x1,
    y1,
    x2,
    y2
  };
}

function projectParamFromGizmo(gizmo, nx, ny, vw, vh) {
  if (!gizmo) return 50;
  const px = nx * vw;
  const py = ny * vh;
  if (gizmo.type === "arc") {
    const cx = gizmo.cx * vw;
    const cy = gizmo.cy * vh;
    let deg = (Math.atan2(py - cy, px - cx) * 180) / Math.PI;
    const sDeg = gizmo.startDeg ?? -60;
    const eDeg = gizmo.endDeg ?? 60;
    while (deg < Math.min(sDeg, eDeg) - 180) deg += 360;
    while (deg > Math.max(sDeg, eDeg) + 180) deg -= 360;
    const span = eDeg - sDeg || 1;
    return clamp(Math.round(((deg - sDeg) / span) * 100), 0, 100);
  }
  const pt = getGizmoPoint(gizmo, 50, vw, vh);
  const dx = pt.x2 - pt.x1;
  const dy = pt.y2 - pt.y1;
  const lenSq = dx * dx + dy * dy || 1;
  const proj = ((px - pt.x1) * dx + (py - pt.y1) * dy) / lenSq;
  return clamp(Math.round(proj * 100), 0, 100);
}

function drawGizmoHandle(ctx, gizmo, paramVal, vw, vh, isDragging) {
  const gp = getGizmoPoint(gizmo, paramVal, vw, vh);
  if (!gp) return;
  ctx.save();
  if (gizmo.type === "arc") {
    const s = ((gizmo.startDeg ?? -60) * Math.PI) / 180;
    const e = ((gizmo.endDeg ?? 60) * Math.PI) / 180;
    ctx.beginPath();
    ctx.arc(gp.cx, gp.cy, gp.rad, s, e, e < s);
    ctx.strokeStyle = "rgba(94, 234, 212, 0.55)";
    ctx.lineWidth = 3;
    ctx.setLineDash([4, 4]);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(gp.x1, gp.y1);
    ctx.lineTo(gp.x2, gp.y2);
    ctx.strokeStyle = "rgba(94, 234, 212, 0.52)";
    ctx.lineWidth = 3;
    ctx.setLineDash([4, 4]);
    ctx.stroke();
  }

  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.arc(gp.x, gp.y, isDragging ? 11 : 9, 0, Math.PI * 2);
  ctx.fillStyle = isDragging ? "#facc15" : "#0d9488";
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = "#ffffff";
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(gp.x, gp.y, 3, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.restore();
}

function resolvePinPositions(targets) {
  const placed = (targets || []).map((t) => ({
    id: t.id,
    x: clamp(Number(t.posPct?.x ?? 50), 6, 94),
    y: clamp(Number(t.posPct?.y ?? 50), 10, 90)
  }));
  for (let i = 0; i < placed.length; i++) {
    for (let j = i + 1; j < placed.length; j++) {
      const dx = placed[j].x - placed[i].x;
      const dy = placed[j].y - placed[i].y;
      const dist = Math.hypot(dx, dy);
      if (dist < 5.5) {
        placed[j].x = clamp(placed[j].x + (dx >= 0 ? 4.2 : -4.2), 6, 94);
        placed[j].y = clamp(placed[j].y + (dy >= 0 ? 4.2 : -4.2), 10, 90);
      }
    }
  }
  return placed;
}

function pickCalloutCorner(pinPos) {
  const x = pinPos?.x ?? 50;
  const y = pinPos?.y ?? 50;
  const isRightHalf = x >= 50;
  const isBottomHalf = y >= 50;
  if (isRightHalf && isBottomHalf) return { cls: "pos-top-left", anchorX: 19, anchorY: 22 };
  if (!isRightHalf && isBottomHalf) return { cls: "pos-top-right", anchorX: 81, anchorY: 22 };
  if (isRightHalf && !isBottomHalf) return { cls: "pos-bottom-left", anchorX: 19, anchorY: 82 };
  return { cls: "pos-bottom-right", anchorX: 81, anchorY: 82 };
}

export function mountMediaStudio(stageEl, topic) {
  if (!stageEl || !topic) return;
  const spec = TOPIC_STUDIOS[topic.id];
  if (!spec || !spec.scenarios || !spec.scenarios.length) return;

  stageEl.setAttribute("data-studio-mounted", "1");

  const pinLayout = resolvePinPositions(spec.targets);
  const pinMap = {};
  pinLayout.forEach((p) => {
    pinMap[p.id] = p;
  });

  const localState = {
    scenarioIdx: 0,
    activeTargetId: spec.scenarios[0].highlightTargetId || (spec.targets[0] && spec.targets[0].id) || null,
    paramVal: spec.scenarios[0].defaultParam ?? spec.paramControl?.defaultVal ?? 50,
    playing: true,
    elapsed: 0,
    duration: spec.scenarios[0].duration || 6.5,
    speed: 1,
    userZoom: 1,
    labelsVisible: true,
    loupeActive: false,
    caliperActive: false,
    caliperPts: [],
    mouseNorm: null,
    draggingGizmo: false,
    camX: spec.scenarios[0].camera?.xPct ?? 50,
    camY: spec.scenarios[0].camera?.yPct ?? 50,
    camZ: spec.scenarios[0].camera?.zoom ?? 1,
    rafId: null,
    lastTs: null,
    destroyed: false
  };

  const scenarioBtnsHtml = spec.scenarios
    .map(
      (sc, idx) =>
        '<button type="button" class="sim-sc-btn ' +
        (idx === 0 ? "active" : "") +
        '" data-sc-idx="' +
        idx +
        '">' +
        (idx + 1) +
        ". " +
        escapeHtml(sc.labelAr) +
        "</button>"
    )
    .join("");

  const pinsHtml = (spec.targets || [])
    .map((tg, idx) => {
      const pos = pinMap[tg.id] || { x: 50, y: 50 };
      return (
        '<button type="button" class="sim-3d-pin ' +
        (tg.id === localState.activeTargetId ? "active" : "") +
        '" data-pin-id="' +
        escapeHtml(tg.id) +
        '" style="left:' +
        pos.x.toFixed(1) +
        "%; top:" +
        pos.y.toFixed(1) +
        '%;" title="' +
        escapeHtml(tg.titleEn) +
        '">' +
        (idx + 1) +
        "</button>"
      );
    })
    .join("");

  const inspCardsHtml = (spec.targets || [])
    .map(
      (tg, idx) =>
        '<button type="button" class="ms-insp-card ' +
        (tg.id === localState.activeTargetId ? "active" : "") +
        '" data-insp-id="' +
        escapeHtml(tg.id) +
        '"><div class="ms-insp-card-top"><span class="ms-insp-num">' +
        (idx + 1) +
        '</span><span class="ms-insp-ar">' +
        escapeHtml(tg.labelAr) +
        '</span></div><div class="ms-insp-en">' +
        escapeHtml(tg.titleEn) +
        "</div></button>"
    )
    .join("");

  const paramLabel = spec.paramControl?.labelAr || "متغير المعالجة السريرية";

  stageEl.innerHTML =
    '<div class="ms-stage-viewport" data-ms-viewport>' +
    '  <div class="ms-camera-layer" data-ms-cam>' +
    '    <img class="ms-stage-img" data-ms-img src="' +
    escapeHtml(spec.imageUrl) +
    '" alt="' +
    escapeHtml(spec.titleEn) +
    '" loading="lazy" />' +
    '    <canvas class="ms-overlay-canvas" data-ms-canvas></canvas>' +
    '    <svg class="sim-3d-leaders" data-ms-leaders viewBox="0 0 1000 562.5" preserveAspectRatio="none"></svg>' +
    '    <div class="sim-3d-pins" data-ms-pins>' +
    pinsHtml +
    "</div>" +
    "  </div>" +
    '  <canvas class="ms-tool-canvas" data-ms-tools></canvas>' +
    '  <div class="ms-hud-top-right">' +
    '    <span class="ms-hud-step" data-hud-step>مشهد 1 من ' +
    spec.scenarios.length +
    "</span>" +
    '    <span class="ms-hud-badge-en" data-hud-en></span>' +
    "  </div>" +
    '  <div class="ms-hud-top-left">' +
    '    <span class="ms-physics-badge info" data-hud-status></span>' +
    "  </div>" +
    '  <div class="ms-active-callout" data-ms-callout></div>' +
    '  <div class="ms-hud-tool-bar">' +
    '    <button type="button" class="ms-tool-btn" data-tool="loupe">مكبر 2.5x</button>' +
    '    <button type="button" class="ms-tool-btn" data-tool="caliper">مسطرة mm</button>' +
    '    <button type="button" class="ms-tool-btn" data-tool="labels">إخفاء التسميات</button>' +
    "  </div>" +
    "</div>" +
    '<div class="ms-mobile-callout-slot" data-ms-mobile-callout></div>' +
    '<div class="sim-scenario-strip" data-ms-scenarios>' +
    scenarioBtnsHtml +
    "</div>" +
    '<div class="ms-controls-wrap">' +
    '  <div class="ms-physics-row">' +
    '    <span class="ms-physics-label">' +
    escapeHtml(paramLabel) +
    "</span>" +
    '    <input type="range" class="ms-physics-range" data-ms-param min="0" max="100" value="' +
    localState.paramVal +
    '" />' +
    '    <span class="ms-physics-val" data-ms-param-val></span>' +
    "  </div>" +
    '  <div class="ms-timeline-row">' +
    '    <div class="sim-controls-dock">' +
    '      <button type="button" class="sim-btn primary" data-act="play">إيقاف</button>' +
    '      <button type="button" class="sim-btn" data-act="restart">إعادة</button>' +
    '      <button type="button" class="sim-btn" data-act="step1">+1 ث</button>' +
    '      <button type="button" class="sim-btn" data-speed="0.5">0.5x</button>' +
    '      <button type="button" class="sim-btn primary" data-speed="1">1x</button>' +
    '      <button type="button" class="sim-btn" data-speed="1.5">1.5x</button>' +
    '      <button type="button" class="sim-btn" data-zoom="in">+</button>' +
    '      <button type="button" class="sim-btn" data-zoom="out">-</button>' +
    '      <button type="button" class="sim-btn" data-zoom="reset">توسيط</button>' +
    "    </div>" +
    '    <div class="ms-scrub-wrap">' +
    '      <input type="range" class="ms-scrub-range" data-ms-scrub min="0" max="100" value="0" />' +
    '      <span class="ms-time-readout" data-ms-time>0.0 / 6.5s</span>' +
    "    </div>" +
    "  </div>" +
    "</div>" +
    '<div class="sim-iq-guide" data-ms-guide>' +
    '  <div class="ms-guide-card"><div class="ms-guide-head">شدا تشوف هسه باللقطة؟</div><div class="ms-guide-body" data-g-see></div></div>' +
    '  <div class="ms-guide-card"><div class="ms-guide-head">ليش جاي يصير هيج بالعيادة؟</div><div class="ms-guide-body" data-g-why></div></div>' +
    '  <div class="ms-guide-card exam"><div class="ms-guide-head">زبدة الامتحان عربي و English</div><div class="ms-guide-body" data-g-tip-iq></div><div class="ms-guide-en" data-g-tip-en></div></div>' +
    "</div>" +
    '<div class="sim-inspector"><div class="ms-insp-head">دليل النقاط التشريحية والسريرية التفاعلية</div><div class="ms-insp-grid" data-ms-insp>' +
    inspCardsHtml +
    "</div></div>";

  const viewportEl = stageEl.querySelector("[data-ms-viewport]");
  const camEl = stageEl.querySelector("[data-ms-cam]");
  const imgEl = stageEl.querySelector("[data-ms-img]");
  const canvasEl = stageEl.querySelector("[data-ms-canvas]");
  const toolCanvasEl = stageEl.querySelector("[data-ms-tools]");
  const leadersEl = stageEl.querySelector("[data-ms-leaders]");
  const calloutEl = stageEl.querySelector("[data-ms-callout]");
  const mobileCalloutSlot = stageEl.querySelector("[data-ms-mobile-callout]");
  const hudStepEl = stageEl.querySelector("[data-hud-step]");
  const hudEnEl = stageEl.querySelector("[data-hud-en]");
  const hudStatusEl = stageEl.querySelector("[data-hud-status]");
  const paramRangeEl = stageEl.querySelector("[data-ms-param]");
  const paramValEl = stageEl.querySelector("[data-ms-param-val]");
  const scrubRangeEl = stageEl.querySelector("[data-ms-scrub]");
  const timeReadoutEl = stageEl.querySelector("[data-ms-time]");
  const seeEl = stageEl.querySelector("[data-g-see]");
  const whyEl = stageEl.querySelector("[data-g-why]");
  const tipIqEl = stageEl.querySelector("[data-g-tip-iq]");
  const tipEnEl = stageEl.querySelector("[data-g-tip-en]");
  const playBtn = stageEl.querySelector('[data-act="play"]');
  const labelsBtn = stageEl.querySelector('[data-tool="labels"]');
  const loupeBtn = stageEl.querySelector('[data-tool="loupe"]');
  const caliperBtn = stageEl.querySelector('[data-tool="caliper"]');

  function syncCalloutHost() {
    if (!calloutEl || !viewportEl || !mobileCalloutSlot) return;
    if (window.innerWidth <= 760) {
      if (calloutEl.parentNode !== mobileCalloutSlot) {
        mobileCalloutSlot.appendChild(calloutEl);
      }
    } else if (calloutEl.parentNode !== viewportEl) {
      viewportEl.appendChild(calloutEl);
    }
  }

  function renderCalloutAndLeaders() {
    syncCalloutHost();
    const tg = (spec.targets || []).find((x) => x.id === localState.activeTargetId) || spec.targets?.[0];
    if (!tg || !calloutEl) return;
    const tgIdx = (spec.targets || []).findIndex((x) => x.id === tg.id) + 1;
    const pinPos = pinMap[tg.id] || { x: 50, y: 50 };
    const corner = pickCalloutCorner(pinPos);

    calloutEl.className = "ms-active-callout " + corner.cls;
    calloutEl.innerHTML =
      '<div class="ms-callout-head"><span class="ms-callout-title-ar">' +
      tgIdx +
      ". " +
      escapeHtml(tg.labelAr) +
      "</span></div>" +
      '<div class="ms-callout-title-en">' +
      escapeHtml(tg.titleEn) +
      "</div>" +
      '<div class="ms-callout-desc">' +
      escapeHtml(tg.descIq) +
      "</div>" +
      '<button type="button" class="ms-callout-sync-btn" data-callout-sync>تحديد بالنص الإنجليزي والعراقي</button>';

    calloutEl.querySelector("[data-callout-sync]")?.addEventListener("click", () => {
      const found = highlightTopicTextByKeywords(topic.id, tg.syncKeywords || [tg.titleEn]);
      if (!found) {
        highlightTopicTextByKeywords(topic.id, [tg.labelAr]);
      }
    });

    if (leadersEl) {
      const px = pinPos.x * 10;
      const py = pinPos.y * 5.625;
      const ax = corner.anchorX * 10;
      const ay = corner.anchorY * 5.625;
      const ctrlX = (px + ax) / 2;
      const ctrlY = Math.min(py, ay) - 24;
      leadersEl.innerHTML =
        '<path d="M ' +
        px.toFixed(1) +
        " " +
        py.toFixed(1) +
        " Q " +
        ctrlX.toFixed(1) +
        " " +
        ctrlY.toFixed(1) +
        " " +
        ax.toFixed(1) +
        " " +
        ay.toFixed(1) +
        '" fill="none" stroke="rgba(94, 234, 212, 0.78)" stroke-width="2.2" stroke-dasharray="6 4" />' +
        '<circle cx="' +
        ax.toFixed(1) +
        '" cy="' +
        ay.toFixed(1) +
        '" r="4" fill="#facc15" />';
    }
  }

  function updatePinSelection(targetId) {
    localState.activeTargetId = targetId;
    stageEl.querySelectorAll("[data-pin-id]").forEach((p) => {
      p.classList.toggle("active", p.getAttribute("data-pin-id") === targetId);
    });
    stageEl.querySelectorAll("[data-insp-id]").forEach((c) => {
      c.classList.toggle("active", c.getAttribute("data-insp-id") === targetId);
    });
    renderCalloutAndLeaders();
  }

  function updateParamUI() {
    if (paramRangeEl) paramRangeEl.value = String(localState.paramVal);
    if (paramValEl) {
      const fmt = spec.paramControl?.formatVal
        ? spec.paramControl.formatVal(localState.paramVal)
        : localState.paramVal + "%";
      paramValEl.textContent = fmt;
    }
    const sc = spec.scenarios[localState.scenarioIdx];
    const st = spec.getStatus ? spec.getStatus(sc, localState.paramVal) : null;
    if (hudStatusEl) {
      hudStatusEl.className = "ms-physics-badge " + (st?.tone || "info");
      hudStatusEl.textContent = st?.text || sc?.badgeEn || "Interactive";
    }
  }

  function applyScenario(idx, resetClock = true) {
    const safeIdx = clamp(idx, 0, spec.scenarios.length - 1);
    localState.scenarioIdx = safeIdx;
    const sc = spec.scenarios[safeIdx];
    if (resetClock) localState.elapsed = 0;
    localState.duration = sc.duration || 6.5;
    if (typeof sc.defaultParam === "number") {
      localState.paramVal = sc.defaultParam;
    }
    if (sc.highlightTargetId) {
      updatePinSelection(sc.highlightTargetId);
    }

    stageEl.querySelectorAll("[data-sc-idx]").forEach((b) => {
      b.classList.toggle("active", Number(b.getAttribute("data-sc-idx")) === safeIdx);
    });

    if (hudStepEl) {
      hudStepEl.textContent = "مشهد " + (safeIdx + 1) + " من " + spec.scenarios.length;
    }
    if (hudEnEl) hudEnEl.textContent = sc.badgeEn || sc.labelAr;
    if (seeEl) seeEl.textContent = sc.seeIq || "";
    if (whyEl) whyEl.textContent = sc.whyIq || "";
    if (tipIqEl) tipIqEl.textContent = sc.tipIq || "";
    if (tipEnEl) tipEnEl.textContent = sc.tipEn || "";

    updateParamUI();
  }

  function renderToolOverlay() {
    if (!toolCanvasEl || !viewportEl) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = viewportEl.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    if (toolCanvasEl.width !== Math.round(w * dpr) || toolCanvasEl.height !== Math.round(h * dpr)) {
      toolCanvasEl.width = Math.round(w * dpr);
      toolCanvasEl.height = Math.round(h * dpr);
    }
    const ctx = toolCanvasEl.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    if (localState.caliperActive && localState.caliperPts.length > 0) {
      const p1 = { x: localState.caliperPts[0].vx * w, y: localState.caliperPts[0].vy * h };
      ctx.save();
      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.arc(p1.x, p1.y, 5, 0, Math.PI * 2);
      ctx.fill();

      if (localState.caliperPts.length === 2 || localState.mouseNorm) {
        const rawEnd =
          localState.caliperPts.length === 2 ? localState.caliperPts[1] : localState.mouseNorm;
        const p2 = { x: rawEnd.vx * w, y: rawEnd.vy * h };
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();

        ctx.fillStyle = "#5eead4";
        ctx.beginPath();
        ctx.arc(p2.x, p2.y, 5, 0, Math.PI * 2);
        ctx.fill();

        const dx = (rawEnd.vx - localState.caliperPts[0].vx) * (spec.mmWidth || 120);
        const dy = (rawEnd.vy - localState.caliperPts[0].vy) * ((spec.mmWidth || 120) * (h / w));
        const mmDist = Math.hypot(dx, dy);
        DRAW_HELPERS.drawCanvasPill(
          ctx,
          (p1.x + p2.x) / 2,
          (p1.y + p2.y) / 2 - 14,
          mmDist.toFixed(1) + " mm",
          "warn"
        );
      }
      ctx.restore();
    }

    if (localState.loupeActive && localState.mouseNorm && imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      const vx = localState.mouseNorm.vx * w;
      const vy = localState.mouseNorm.vy * h;
      const loupeR = 62;
      const zoomFactor = 2.5;
      const camRect = camEl.getBoundingClientRect();
      const relX = clamp((localState.mouseNorm.clientX - camRect.left) / Math.max(1, camRect.width), 0, 1);
      const relY = clamp((localState.mouseNorm.clientY - camRect.top) / Math.max(1, camRect.height), 0, 1);

      const srcW = (loupeR * 2) / zoomFactor / Math.max(1, localState.camZ);
      const srcH = (loupeR * 2) / zoomFactor / Math.max(1, localState.camZ);
      const natRatioX = imgEl.naturalWidth / Math.max(1, w);
      const natRatioY = imgEl.naturalHeight / Math.max(1, h);
      const cropW = Math.max(20, srcW * natRatioX);
      const cropH = Math.max(20, srcH * natRatioY);
      const sx = clamp(relX * imgEl.naturalWidth - cropW / 2, 0, Math.max(0, imgEl.naturalWidth - cropW));
      const sy = clamp(relY * imgEl.naturalHeight - cropH / 2, 0, Math.max(0, imgEl.naturalHeight - cropH));

      ctx.save();
      ctx.beginPath();
      ctx.arc(vx, vy, loupeR, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = "#051020";
      ctx.fillRect(vx - loupeR, vy - loupeR, loupeR * 2, loupeR * 2);
      ctx.drawImage(imgEl, sx, sy, cropW, cropH, vx - loupeR, vy - loupeR, loupeR * 2, loupeR * 2);
      ctx.strokeStyle = "rgba(94, 234, 212, 0.5)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(vx - 14, vy);
      ctx.lineTo(vx + 14, vy);
      ctx.moveTo(vx, vy - 14);
      ctx.lineTo(vx, vy + 14);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.arc(vx, vy, loupeR, 0, Math.PI * 2);
      ctx.strokeStyle = "#5eead4";
      ctx.lineWidth = 2.6;
      ctx.stroke();
      DRAW_HELPERS.drawCanvasPill(ctx, vx, vy + loupeR + 12, "2.5x", "info");
      ctx.restore();
    }
  }

  function tick(ts) {
    if (localState.destroyed) return;
    const dt = localState.lastTs !== null ? Math.min(0.1, (ts - localState.lastTs) / 1000) : 0;
    localState.lastTs = ts;

    const sc = spec.scenarios[localState.scenarioIdx];
    if (localState.playing && sc) {
      localState.elapsed += dt * localState.speed;
      if (localState.elapsed >= localState.duration) {
        localState.elapsed = 0;
        const nextIdx = (localState.scenarioIdx + 1) % spec.scenarios.length;
        applyScenario(nextIdx, false);
      }
    }

    const tNorm = localState.duration > 0 ? clamp(localState.elapsed / localState.duration, 0, 1) : 0;
    if (scrubRangeEl) scrubRangeEl.value = String(Math.round(tNorm * 100));
    if (timeReadoutEl) {
      timeReadoutEl.textContent = localState.elapsed.toFixed(1) + " / " + localState.duration.toFixed(1) + "s";
    }

    const activeSc = spec.scenarios[localState.scenarioIdx] || {};
    const targetZ = clamp((activeSc.camera?.zoom ?? 1) * localState.userZoom, 1, 2.5);
    const targetX = activeSc.camera?.xPct ?? 50;
    const targetY = activeSc.camera?.yPct ?? 50;
    localState.camX += (targetX - localState.camX) * 0.16;
    localState.camY += (targetY - localState.camY) * 0.16;
    localState.camZ += (targetZ - localState.camZ) * 0.16;

    const maxShift = (localState.camZ - 1) * 50;
    const txPct = clamp((50 - localState.camX) * localState.camZ, -maxShift, maxShift);
    const tyPct = clamp((50 - localState.camY) * localState.camZ, -maxShift, maxShift);
    if (camEl) {
      camEl.style.transform =
        "translate3d(" + txPct.toFixed(2) + "%, " + tyPct.toFixed(2) + "%, 0) scale(" + localState.camZ.toFixed(3) + ")";
    }

    if (canvasEl && camEl) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.max(1, camEl.clientWidth);
      const ch = Math.max(1, camEl.clientHeight);
      if (canvasEl.width !== Math.round(cw * dpr) || canvasEl.height !== Math.round(ch * dpr)) {
        canvasEl.width = Math.round(cw * dpr);
        canvasEl.height = Math.round(ch * dpr);
      }
      const ctx = canvasEl.getContext("2d");
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);

        if (localState.labelsVisible) {
          const toPx = (nx, ny) => ({ x: nx * cw, y: ny * ch });
          const statePayload = {
            scenarioIdx: localState.scenarioIdx,
            scenarioId: activeSc.id,
            paramVal: localState.paramVal,
            activeTargetId: localState.activeTargetId
          };

          const focusX = (activeSc.camera?.xPct ?? 50) / 100;
          const focusY = (activeSc.camera?.yPct ?? 50) / 100;
          const fp = toPx(focusX, focusY);
          DRAW_HELPERS.drawFocusAperture(ctx, fp.x, fp.y, Math.min(cw, ch) * 0.28, cw, ch, 0.25);

          if (typeof spec.drawOverlay === "function") {
            try {
              spec.drawOverlay(ctx, cw, ch, tNorm, statePayload, toPx, DRAW_HELPERS);
            } catch (_) {
              // Keep RAF resilient if resize transient
            }
          }

          if (spec.gizmo) {
            drawGizmoHandle(ctx, spec.gizmo, localState.paramVal, cw, ch, localState.draggingGizmo);
          }
        }
      }
    }

    renderToolOverlay();
    localState.rafId = window.requestAnimationFrame(tick);
  }

  function pointerToCanvasNorm(e) {
    const targetRect = canvasEl.getBoundingClientRect();
    return {
      nx: clamp((e.clientX - targetRect.left) / Math.max(1, targetRect.width), 0, 1),
      ny: clamp((e.clientY - targetRect.top) / Math.max(1, targetRect.height), 0, 1),
      vw: Math.max(1, camEl.clientWidth),
      vh: Math.max(1, camEl.clientHeight)
    };
  }

  function pointerToViewportNorm(e) {
    const vr = viewportEl.getBoundingClientRect();
    return {
      vx: clamp((e.clientX - vr.left) / Math.max(1, vr.width), 0, 1),
      vy: clamp((e.clientY - vr.top) / Math.max(1, vr.height), 0, 1),
      clientX: e.clientX,
      clientY: e.clientY
    };
  }

  canvasEl?.addEventListener("pointerdown", (e) => {
    if (localState.caliperActive) {
      const vp = pointerToViewportNorm(e);
      if (localState.caliperPts.length >= 2) localState.caliperPts = [vp];
      else localState.caliperPts.push(vp);
      return;
    }
    if (!localState.labelsVisible || !spec.gizmo) return;
    const info = pointerToCanvasNorm(e);
    const gp = getGizmoPoint(spec.gizmo, localState.paramVal, info.vw, info.vh);
    if (!gp) return;
    const dist = Math.hypot(info.nx * info.vw - gp.x, info.ny * info.vh - gp.y);
    if (dist <= 26) {
      localState.draggingGizmo = true;
      canvasEl.setPointerCapture(e.pointerId);
    }
  });

  window.addEventListener("pointermove", onGlobalMove);
  window.addEventListener("pointerup", onGlobalUp);

  function onGlobalMove(e) {
    if (localState.destroyed) return;
    if (viewportEl) {
      const vr = viewportEl.getBoundingClientRect();
      if (
        e.clientX >= vr.left &&
        e.clientX <= vr.right &&
        e.clientY >= vr.top &&
        e.clientY <= vr.bottom
      ) {
        localState.mouseNorm = pointerToViewportNorm(e);
      } else if (!localState.draggingGizmo) {
        localState.mouseNorm = null;
      }
    }
    if (localState.draggingGizmo && localState.labelsVisible && spec.gizmo) {
      const info = pointerToCanvasNorm(e);
      localState.paramVal = projectParamFromGizmo(spec.gizmo, info.nx, info.ny, info.vw, info.vh);
      updateParamUI();
    }
  }

  function onGlobalUp() {
    localState.draggingGizmo = false;
  }

  stageEl.querySelectorAll("[data-sc-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyScenario(Number(btn.getAttribute("data-sc-idx")));
    });
  });

  stageEl.querySelectorAll("[data-pin-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-pin-id");
      updatePinSelection(id);
    });
  });

  stageEl.querySelectorAll("[data-insp-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-insp-id");
      updatePinSelection(id);
      const tg = (spec.targets || []).find((x) => x.id === id);
      if (tg) highlightTopicTextByKeywords(topic.id, tg.syncKeywords || [tg.titleEn]);
    });
  });

  paramRangeEl?.addEventListener("input", () => {
    localState.paramVal = Number(paramRangeEl.value);
    updateParamUI();
  });

  scrubRangeEl?.addEventListener("input", () => {
    const pct = Number(scrubRangeEl.value) / 100;
    localState.elapsed = pct * localState.duration;
  });

  playBtn?.addEventListener("click", () => {
    localState.playing = !localState.playing;
    playBtn.textContent = localState.playing ? "إيقاف" : "تشغيل";
  });

  stageEl.querySelector('[data-act="restart"]')?.addEventListener("click", () => {
    localState.elapsed = 0;
    localState.playing = true;
    if (playBtn) playBtn.textContent = "إيقاف";
  });

  stageEl.querySelector('[data-act="step1"]')?.addEventListener("click", () => {
    localState.elapsed = Math.min(localState.duration - 0.05, localState.elapsed + 1);
  });

  stageEl.querySelectorAll("[data-speed]").forEach((btn) => {
    btn.addEventListener("click", () => {
      localState.speed = Number(btn.getAttribute("data-speed")) || 1;
      stageEl.querySelectorAll("[data-speed]").forEach((b) => {
        b.classList.toggle("primary", b === btn);
      });
    });
  });

  stageEl.querySelectorAll("[data-zoom]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-zoom");
      if (mode === "in") localState.userZoom = clamp(localState.userZoom + 0.2, 1, 2.2);
      else if (mode === "out") localState.userZoom = clamp(localState.userZoom - 0.2, 1, 2.2);
      else localState.userZoom = 1;
    });
  });

  loupeBtn?.addEventListener("click", () => {
    localState.loupeActive = !localState.loupeActive;
    if (localState.loupeActive) localState.caliperActive = false;
    loupeBtn.classList.toggle("active", localState.loupeActive);
    caliperBtn?.classList.remove("active");
    viewportEl?.classList.toggle("tool-active", localState.loupeActive || localState.caliperActive);
  });

  caliperBtn?.addEventListener("click", () => {
    localState.caliperActive = !localState.caliperActive;
    if (localState.caliperActive) localState.loupeActive = false;
    localState.caliperPts = [];
    caliperBtn.classList.toggle("active", localState.caliperActive);
    loupeBtn?.classList.remove("active");
    viewportEl?.classList.toggle("tool-active", localState.loupeActive || localState.caliperActive);
  });

  labelsBtn?.addEventListener("click", () => {
    localState.labelsVisible = !localState.labelsVisible;
    localState.draggingGizmo = false;
    viewportEl?.classList.toggle("ms-labels-hidden", !localState.labelsVisible);
    labelsBtn.classList.toggle("active", !localState.labelsVisible);
    labelsBtn.textContent = localState.labelsVisible ? "إخفاء التسميات" : "إظهار التسميات";
    if (!localState.labelsVisible && canvasEl) {
      const ctx = canvasEl.getContext("2d");
      if (ctx) ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
    }
  });

  window.addEventListener("resize", syncCalloutHost);

  applyScenario(0, true);
  localState.rafId = window.requestAnimationFrame(tick);

  ACTIVE_STUDIOS.push({
    destroy() {
      localState.destroyed = true;
      if (localState.rafId) window.cancelAnimationFrame(localState.rafId);
      window.removeEventListener("pointermove", onGlobalMove);
      window.removeEventListener("pointerup", onGlobalUp);
      window.removeEventListener("resize", syncCalloutHost);
    }
  });
}
