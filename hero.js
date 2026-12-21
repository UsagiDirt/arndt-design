// Every letter shows an ocean. Still when idle; animates on hover, focus, or tap.
const ocean = (c, w, h, t, n) => {
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#9fd8e0'); g.addColorStop(.25, '#2a9bb0'); g.addColorStop(.6, '#0f5f86'); g.addColorStop(1, '#06223f');
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  const layers = [
    {y:.28, a:.04, f:2.2, s:.9, col:'rgba(190,240,245,.35)'},
    {y:.42, a:.05, f:2.8, s:-1.2, col:'rgba(60,170,195,.55)'},
    {y:.58, a:.06, f:2.0, s:1.5, col:'rgba(20,110,150,.65)'},
    {y:.74, a:.07, f:1.6, s:-1.8, col:'rgba(8,60,105,.8)'},
    {y:.88, a:.06, f:2.4, s:2.1, col:'rgba(4,32,66,.95)'}
  ];
  layers.forEach((L, i) => {
    c.fillStyle = L.col; c.beginPath(); c.moveTo(0, h);
    for (let x = 0; x <= w; x += 4) {
      const y = h * L.y + Math.sin(x / w * Math.PI * 2 * L.f + t * L.s + n * 1.3 + i) * h * L.a + Math.sin(x / w * 9 + t * L.s * 1.7 + n) * h * .01;
      c.lineTo(x, y);
    }
    c.lineTo(w, h); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.5; c.beginPath();
    for (let x = 0; x <= w; x += 4) {
      const y = h * L.y + Math.sin(x / w * Math.PI * 2 * L.f + t * L.s + n * 1.3 + i) * h * L.a + Math.sin(x / w * 9 + t * L.s * 1.7 + n) * h * .01;
      x ? c.lineTo(x, y) : c.moveTo(x, y);
    }
    c.stroke();
  });
  c.fillStyle = 'rgba(255,255,255,.7)';
  for (let i = 0; i < 14; i++) {
    const x = (i * 53 + n * 29) % w, y = h * (.3 + ((i * 37 + n * 11) % 60) / 100) + Math.sin(t * 2 + i) * 3;
    c.fillRect(x, y, 2, 2);
  }
};

document.querySelectorAll('.letter').forEach((el, n) => {
  el.style.background = '#000'; el.style.animation = 'none';
  el.tabIndex = 0;
  const cv = document.createElement('canvas');
  cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:0';
  el.prepend(cv);
  const ctx = cv.getContext('2d');
  let lastMs = 0, playing = false, raf = 0;
  const draw = (ms) => ocean(ctx, cv.width, cv.height, ms / 1000, n);
  const fit = () => { cv.width = el.clientWidth; cv.height = el.clientHeight; draw(lastMs); };
  fit(); new ResizeObserver(fit).observe(el);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const loop = (ms) => { if (!playing) return; lastMs = ms; draw(ms); raf = requestAnimationFrame(loop); };
  const start = () => { if (playing) return; playing = true; if (!reduce) raf = requestAnimationFrame(loop); };
  const stop = () => { playing = false; cancelAnimationFrame(raf); };
  el.addEventListener('mouseenter', start);
  el.addEventListener('mouseleave', stop);
  el.addEventListener('focus', start);
  el.addEventListener('blur', stop);
  el.addEventListener('touchstart', () => { playing ? stop() : start(); }, {passive:true});
});
