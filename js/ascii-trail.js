// Keep the previous gradient available in the tuning panel.
if (new URLSearchParams(location.search).has('tune')) {
  import('./backdrop.js');
} else {
  const name = document.querySelector('.identity__name--image img');
  if (name) startTrail(name);
}

function startTrail(name) {
  const marks = "/-\\";
  const enabled = matchMedia('(any-pointer: fine) and (prefers-reduced-motion: no-preference)');
  const layer = document.createElement('canvas');
  layer.setAttribute('aria-hidden', 'true');
  layer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:-1';
  layer.style.filter = getComputedStyle(name).filter;
  document.body.prepend(layer);
  const ctx = layer.getContext('2d');
  const cells = new Map();
  let sx, sy, last, frame;

  function resize() {
    const scale = parseFloat(getComputedStyle(name).width) / 1298;
    // The original artwork repeats five columns per 24 pixels and seven rows per 50.
    sx = 4.8 * scale;
    sy = 7.14 * scale;
    layer.width = Math.round(innerWidth * devicePixelRatio);
    layer.height = Math.round(innerHeight * devicePixelRatio);
    layer.style.width = innerWidth + 'px';
    layer.style.height = innerHeight + 'px';
    ctx.scale(devicePixelRatio, devicePixelRatio);
    ctx.font = (sx / 0.6) + 'px Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#222';
    cells.clear();
    last = null;
  }
  new ResizeObserver(resize).observe(name);
  window.addEventListener('resize', resize);
  resize();

  function paint(now) {
    // Finish the last half-segment when the pointer stops.
    if (last && now - last.time > 32) {
      segment(last.startX, last.startY, last.x, last.y, last.time);
      last.startX = last.x;
      last.startY = last.y;
    }
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const [key, cell] of cells) {
      const age = now - cell.time;
      if (age >= 400) {
        cells.delete(key);
        continue;
      }
      ctx.globalAlpha = Math.min(1, (400 - age) / 220);
      ctx.fillText(marks[cell.mark], (cell.x + 0.5) * sx, (cell.y + 0.5) * sy);
    }
    frame = cells.size ? requestAnimationFrame(paint) : null;
  }

  function stamp(x, y, time) {
    const key = x + ',' + y;
    const mark = cells.get(key)?.mark ?? Math.floor(Math.random() * 3);
    cells.set(key, { x, y, time, mark });
  }

  window.addEventListener('pointermove', event => {
    if (!enabled.matches || event.pointerType !== 'mouse' || event.buttons || !sx) {
      last = null;
      return;
    }
    const x = event.clientX / sx, y = event.clientY / sy;
    const time = performance.now();
    const control = last;
    last = { x, y, time, startX: x, startY: y };
    if (!control || time - control.time > 100) return;

    // Join consecutive midpoints with a quadratic curve through each bend.
    const endX = last.startX = (control.x + x) / 2;
    const endY = last.startY = (control.y + y) / 2;
    let px = control.startX, py = control.startY;
    const bend = Math.hypot(px - 2 * control.x + endX, py - 2 * control.y + endY);
    const parts = Math.max(1, Math.ceil(Math.sqrt(bend)));
    for (let i = 1; i <= parts; i++) {
      const t = i / parts, u = 1 - t;
      const cx = u*u*control.startX + 2*u*t*control.x + t*t*endX;
      const cy = u*u*control.startY + 2*u*t*control.y + t*t*endY;
      segment(px, py, cx, cy, time);
      px = cx;
      py = cy;
    }
    if (!frame) frame = requestAnimationFrame(paint);
  });

  function segment(x0, y0, x, y, time) {
    const dx = x - x0, dy = y - y0;
    const across = Math.abs(dx) >= Math.abs(dy);
    const steps = Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)));
    // Two adjacent rows on horizontal strokes, two columns on vertical ones.
    for (let i = 1; i <= steps; i++) {
      const col = Math.floor(x0 + dx * i / steps);
      const row = Math.floor(y0 + dy * i / steps);
      stamp(col, row, time);
      stamp(col - Number(!across), row - Number(across), time);
    }
  }
  document.documentElement.addEventListener('pointerleave', () => { last = null; });
}
