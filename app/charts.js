// NusaStat chart helpers — small canvas charts, no library.
// Every chart draws from NUSA series data, scales to its container,
// and labels its axes in plain text so the figure is readable.

function setupCanvas(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  const h = height || 260;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  canvas.style.height = h + "px";
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  return { ctx: ctx, w: w, h: h };
}

function chartFrame(ctx, w, h, pad) {
  ctx.clearRect(0, 0, w, h);
  ctx.font = "12px system-ui, -apple-system, sans-serif";
  ctx.fillStyle = "#57534e";
  ctx.strokeStyle = "#e7e5e4";
  ctx.lineWidth = 1;
  return pad;
}

function drawBarChart(canvas, labels, values, opts) {
  const o = opts || {};
  const s = setupCanvas(canvas, o.height || 260);
  const ctx = s.ctx, w = s.w, h = s.h;
  const pad = { l: 56, r: 12, t: 14, b: 30 };
  chartFrame(ctx, w, h, pad);
  const max = Math.max.apply(null, values) * 1.12;
  const min = Math.min(0, Math.min.apply(null, values));
  const plotW = w - pad.l - pad.r, plotH = h - pad.t - pad.b;
  const n = values.length, slot = plotW / n, barW = Math.min(46, slot * 0.62);
  // gridlines + y labels
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (let g = 0; g <= 4; g++) {
    const v = min + (max - min) * g / 4;
    const y = pad.t + plotH - (v - min) / (max - min) * plotH;
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y); ctx.stroke();
    ctx.fillText(o.format ? o.format(v) : Math.round(v), pad.l - 8, y);
  }
  // bars + value labels + x labels
  ctx.textAlign = "center";
  for (let i = 0; i < n; i++) {
    const x = pad.l + slot * i + (slot - barW) / 2;
    const bh = (values[i] - min) / (max - min) * plotH;
    const y = pad.t + plotH - bh;
    ctx.fillStyle = o.color || "#166534";
    ctx.fillRect(x, y, barW, bh);
    ctx.fillStyle = "#1c1917";
    ctx.textBaseline = "bottom";
    ctx.fillText(o.format ? o.format(values[i]) : values[i], x + barW / 2, y - 4);
    ctx.fillStyle = "#57534e";
    ctx.textBaseline = "top";
    ctx.fillText(labels[i], x + barW / 2, pad.t + plotH + 8);
  }
}

function drawLineChart(canvas, labels, values, opts) {
  const o = opts || {};
  const s = setupCanvas(canvas, o.height || 260);
  const ctx = s.ctx, w = s.w, h = s.h;
  const pad = { l: 56, r: 16, t: 14, b: 30 };
  chartFrame(ctx, w, h, pad);
  const max = Math.max.apply(null, values) * 1.08;
  const min = Math.min.apply(null, values) * 0.92;
  const plotW = w - pad.l - pad.r, plotH = h - pad.t - pad.b;
  const n = values.length;
  const px = function (i) { return pad.l + plotW * i / (n - 1); };
  const py = function (v) { return pad.t + plotH - (v - min) / (max - min) * plotH; };
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (let g = 0; g <= 4; g++) {
    const v = min + (max - min) * g / 4;
    const y = py(v);
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y); ctx.stroke();
    ctx.fillText(o.format ? o.format(v) : v.toFixed(1), pad.l - 8, y);
  }
  // area fill
  ctx.beginPath();
  ctx.moveTo(px(0), py(values[0]));
  for (let i = 1; i < n; i++) ctx.lineTo(px(i), py(values[i]));
  ctx.lineTo(px(n - 1), pad.t + plotH);
  ctx.lineTo(px(0), pad.t + plotH);
  ctx.closePath();
  ctx.fillStyle = "rgba(22, 101, 52, 0.12)";
  ctx.fill();
  // line + points + value labels
  ctx.beginPath();
  ctx.moveTo(px(0), py(values[0]));
  for (let i = 1; i < n; i++) ctx.lineTo(px(i), py(values[i]));
  ctx.strokeStyle = o.color || "#166534";
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = "#1c1917";
  ctx.textAlign = "center";
  for (let i = 0; i < n; i++) {
    ctx.beginPath();
    ctx.arc(px(i), py(values[i]), 4, 0, Math.PI * 2);
    ctx.fillStyle = o.color || "#166534";
    ctx.fill();
    ctx.fillStyle = "#1c1917";
    ctx.textBaseline = "bottom";
    ctx.fillText(o.format ? o.format(values[i]) : values[i], px(i), py(values[i]) - 8);
    ctx.fillStyle = "#57534e";
    ctx.textBaseline = "top";
    ctx.fillText(labels[i], px(i), pad.t + plotH + 8);
  }
}

function drawDonut(canvas, parts, opts) {
  const o = opts || {};
  const s = setupCanvas(canvas, o.height || 240);
  const ctx = s.ctx, w = s.w, h = s.h;
  chartFrame(ctx, w, h, 0);
  const cx = 110, cy = h / 2, r = Math.min(88, h / 2 - 16), inner = r * 0.58;
  const total = parts.reduce(function (a, p) { return a + p.share; }, 0);
  const colors = o.colors || ["#166534", "#c2410c", "#b45309", "#0e7490", "#6d28d9"];
  let a0 = -Math.PI / 2;
  parts.forEach(function (p, i) {
    const a1 = a0 + (p.share / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a0, a1);
    ctx.closePath();
    ctx.fillStyle = colors[i % colors.length];
    ctx.fill();
    a0 = a1;
  });
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = "#faf7f0";
  ctx.fill();
  ctx.fillStyle = "#1c1917";
  ctx.font = "bold 20px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("100%", cx, cy - 8);
  ctx.font = "12px system-ui, -apple-system, sans-serif";
  ctx.fillStyle = "#57534e";
  ctx.fillText("of GDP", cx, cy + 12);
  // legend
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.font = "13px system-ui, -apple-system, sans-serif";
  parts.forEach(function (p, i) {
    const y = 24 + i * 28;
    ctx.fillStyle = colors[i % colors.length];
    ctx.fillRect(230, y - 7, 14, 14);
    ctx.fillStyle = "#1c1917";
    ctx.fillText(p.name + " — " + p.share + "%", 252, y);
  });
}
