/* Watercolour cursor: soft drops of colour bloom where the mouse moves and fade out.
   Mouse and trackpad only (not touch), and off when "reduce motion" is on. */
(function () {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var c = document.createElement('canvas');
  c.setAttribute('aria-hidden', 'true');
  c.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:40;mix-blend-mode:multiply';
  document.body.appendChild(c);
  var ctx = c.getContext('2d'), dpr = 1, drops = [], last = null, hue = 0, running = false;
  // rose, lilac, sky: the colours of the blot pictures
  var PAL = [[226, 128, 152], [186, 160, 216], [140, 170, 222], [232, 168, 150]];
  function size() { dpr = Math.min(window.devicePixelRatio || 1, 2); c.width = innerWidth * dpr; c.height = innerHeight * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  function mix(a, b, t) { return [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * t); }); }
  function colour() {
    hue = (hue + 0.006) % PAL.length;
    var i = Math.floor(hue), t = hue - i;
    return mix(PAL[i], PAL[(i + 1) % PAL.length], t);
  }
  function add(x, y, speed) {
    drops.push({ x: x + (Math.random() - 0.5) * 6, y: y + (Math.random() - 0.5) * 6, r: 10 + Math.min(speed, 40) * 0.5,
      grow: 26 + Math.random() * 22, born: performance.now(), life: 1500 + Math.random() * 700, c: colour() });
    if (drops.length > 140) drops.shift();
    if (!running) { running = true; requestAnimationFrame(draw); }
  }
  function draw(now) {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    drops = drops.filter(function (d) { return now - d.born < d.life; });
    drops.forEach(function (d) {
      var k = (now - d.born) / d.life, ease = 1 - Math.pow(1 - k, 3);
      var r = d.r + d.grow * ease, a = 0.16 * (1 - k);
      var g = ctx.createRadialGradient(d.x, d.y, r * 0.15, d.x, d.y, r);
      g.addColorStop(0, 'rgba(' + d.c + ',' + a + ')');
      g.addColorStop(0.7, 'rgba(' + d.c + ',' + a * 0.55 + ')');
      g.addColorStop(1, 'rgba(' + d.c + ',0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.fill();
    });
    if (drops.length) requestAnimationFrame(draw); else { running = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
  }
  addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    if (!last) { last = { x: e.clientX, y: e.clientY }; return; }
    var dx = e.clientX - last.x, dy = e.clientY - last.y, dist = Math.hypot(dx, dy);
    if (dist < 9) return;
    var steps = Math.min(Math.floor(dist / 14), 4);
    for (var i = 1; i <= Math.max(1, steps); i++) add(last.x + dx * i / Math.max(1, steps), last.y + dy * i / Math.max(1, steps), dist);
    last = { x: e.clientX, y: e.clientY };
  }, { passive: true });
  document.addEventListener('pointerleave', function () { last = null; });
  addEventListener('resize', size); size();
})();
