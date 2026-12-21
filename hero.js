// One video per letter. If a clip file is missing, a themed canvas animation plays instead.
// Everything is paused (still frame) until the letter is hovered, focused, or tapped.
const themes = [
  {file:'videos/a-dinosaurs.mp4', scene:'dino'},
  {file:'videos/r-rust-survival.mp4', scene:'embers'},
  {file:'videos/n-noir.mp4', scene:'noir'},
  {file:'videos/d-dragons.mp4', scene:'fire'},
  {file:'videos/t-top-hats.mp4', scene:'hats'},
  {file:'videos/d-diamond-baseball.mp4', scene:'baseball'},
  {file:'videos/e-explorers-steampunk.mp4', scene:'gears'},
  {file:'videos/s-superheroes.mp4', scene:'comic'},
  {file:'videos/i-inventors-lab.mp4', scene:'tesla'},
  {file:'videos/g-golf.mp4', scene:'golf'},
  {file:'videos/n-neon-arcade.mp4', scene:'arcade'}
];
const INK='#1a1208', PAPER='#e3d2a8', SEPIA='#8a5a2b', GOLD='#c9a24b', RED='#8c2a2a';
const R = (a,b)=>a+Math.random()*(b-a);
const scenes = {
  dino(c,w,h,t){c.fillStyle=PAPER;c.fillRect(0,0,w,h);c.fillStyle=INK;
    const x=((t*30)%(w*1.6))-w*.3,y=h*.68,b=Math.sin(t*6)*3;
    c.beginPath();c.ellipse(x,y+b,w*.22,h*.12,0,0,7);c.fill();
    c.beginPath();c.moveTo(x+w*.15,y);c.quadraticCurveTo(x+w*.3,y-h*.3,x+w*.28,y-h*.3);c.lineTo(x+w*.36,y-h*.28);c.lineTo(x+w*.26,y-h*.18);c.fill();
    c.beginPath();c.moveTo(x-w*.2,y);c.lineTo(x-w*.4,y+h*.05);c.lineTo(x-w*.2,y+h*.06);c.fill();
    for(let i=0;i<2;i++){const l=Math.sin(t*6+i*3)*8;c.fillRect(x-w*.1+i*w*.2+l,y+h*.08,w*.05,h*.2);}
    c.fillStyle=SEPIA;c.fillRect(0,h*.92,w,h*.08);},
  embers(c,w,h,t,st){c.fillStyle='#2a1a10';c.fillRect(0,0,w,h);
    st.p=st.p||Array.from({length:40},()=>({x:R(0,w),y:R(0,h),v:R(10,40)}));
    st.p.forEach(p=>{p.y-=p.v*.016;p.x+=Math.sin(t+p.v)*.4;if(p.y<0){p.y=h;p.x=R(0,w)}
      c.fillStyle=`rgba(${190+p.v},${80+p.v},30,${p.y/h})`;c.fillRect(p.x,p.y,3,3);});
    c.fillStyle='#4a3a2a';c.fillRect(0,h*.88,w,h*.12);},
  noir(c,w,h,t){c.fillStyle='#0c0c0c';c.fillRect(0,0,w,h);c.fillStyle='#d8d0b8';
    for(let i=-2;i<14;i++){c.fillRect(0,((i*h/9)+t*12)%(h+30)-15,w,h/22);}
    c.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<20;i++){const x=(i*37+t*60)%w;c.fillRect(x,((i*53+t*400)%h),1,12);}},
  fire(c,w,h,t,st){c.fillStyle='#1a0c08';c.fillRect(0,0,w,h);
    for(let i=0;i<14;i++){const x=w*(i/13)+Math.sin(t*3+i)*6,hh=h*(.35+.25*Math.sin(t*5+i*1.7));
      c.fillStyle=i%2?'#a33a1a':'#d98a2a';c.beginPath();c.moveTo(x-w*.06,h);c.quadraticCurveTo(x,h-hh*1.4,x+w*.06,h);c.fill();}},
  hats(c,w,h,t){c.fillStyle=PAPER;c.fillRect(0,0,w,h);c.fillStyle=INK;
    for(let i=0;i<4;i++){const x=w*(.2+i*.22),y=((t*25+i*h*.3)%(h*1.2))-h*.1,s=w*.12;
      c.save();c.translate(x,h-y);c.rotate(Math.sin(t+i)*.3);c.fillRect(-s,-s*.15,s*2,s*.2);c.fillRect(-s*.6,-s*1.1,s*1.2,s);
      c.fillStyle=GOLD;c.fillRect(-s*.6,-s*.45,s*1.2,s*.15);c.fillStyle=INK;c.restore();}},
  baseball(c,w,h,t){c.fillStyle='#2f4a2a';c.fillRect(0,0,w,h);c.fillStyle='#b99a63';c.fillRect(0,h*.82,w,h*.18);
    const k=(t*.6)%1,x=w*(.1+.8*k),y=h*.8-Math.sin(k*Math.PI)*h*.6,r=w*.1;
    c.fillStyle='#f3ead2';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle=RED;c.lineWidth=2;
    c.beginPath();c.arc(x-r*1.1,y,r*.9,-.8,.8);c.stroke();c.beginPath();c.arc(x+r*1.1,y,r*.9,Math.PI-.8,Math.PI+.8);c.stroke();},
  gears(c,w,h,t){c.fillStyle='#2a1d10';c.fillRect(0,0,w,h);
    [[.35,.4,.3,1],[.7,.65,.22,-1.4],[.65,.2,.15,1.8]].forEach(([fx,fy,fr,sp])=>{
      const r=w*fr;c.save();c.translate(w*fx,h*fy);c.rotate(t*sp*.8);c.fillStyle=GOLD;
      for(let i=0;i<10;i++){c.rotate(Math.PI/5);c.fillRect(-r*.1,-r*1.2,r*.2,r*.3);}
      c.beginPath();c.arc(0,0,r,0,7);c.fill();c.fillStyle='#2a1d10';c.beginPath();c.arc(0,0,r*.4,0,7);c.fill();c.restore();});},
  comic(c,w,h,t){c.fillStyle='#f1e4b8';c.fillRect(0,0,w,h);c.fillStyle=RED;
    const g=w/8,p=(Math.sin(t*4)+1)/2;
    for(let y=0;y<h;y+=g)for(let x=0;x<w;x+=g){const d=Math.hypot(x-w/2,y-h/2)/w;c.beginPath();c.arc(x,y,Math.max(0,g*.5*(1-d)*(.6+p*.6)),0,7);c.fill();}
    c.fillStyle=INK;c.font=`bold ${w*.3}px Impact,sans-serif`;c.textAlign='center';c.fillText(p>.5?'POW!':'ZAP!',w/2,h*.55);},
  tesla(c,w,h,t){c.fillStyle='#10161a';c.fillRect(0,0,w,h);c.strokeStyle='#bfe8e0';c.lineWidth=2;
    for(let k=0;k<4;k++){c.beginPath();let x=w/2,y=h*.85;c.moveTo(x,y);
      for(let i=0;i<8;i++){x+=R(-w*.12,w*.12)+(k-1.5)*5;y-=h*.1;c.lineTo(x,y);}c.stroke();}
    c.fillStyle=GOLD;c.beginPath();c.arc(w/2,h*.88,w*.08,0,7);c.fill();},
  golf(c,w,h,t){c.fillStyle='#3c6a35';c.fillRect(0,0,w,h);c.fillStyle='#4a7c42';
    for(let i=0;i<8;i+=2)c.fillRect(0,i*h/8,w,h/8);
    c.fillStyle=INK;c.beginPath();c.arc(w*.8,h*.7,w*.07,0,7);c.fill();
    const k=(t*.4)%1;c.fillStyle='#fff';c.beginPath();c.arc(w*(.15+.65*k),h*.7+Math.sin(k*Math.PI)*-h*.3*(1-k),w*.045,0,7);c.fill();},
  arcade(c,w,h,t){c.fillStyle='#0b0b14';c.fillRect(0,0,w,h);c.strokeStyle='#d8a0e8';c.lineWidth=1;
    for(let i=0;i<10;i++){const y=h*.5+((i*h/10+t*20)%(h*.5));c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();}
    for(let i=-5;i<=5;i++){c.beginPath();c.moveTo(w/2,h*.5);c.lineTo(w/2+i*w*.2,h);c.stroke();}
    c.fillStyle='#f0e0ff';const o=Math.sin(t*2)*w*.1;
    [[0,0],[1,0],[0,1],[1,1],[2,0],[2,1]].forEach(([a,b])=>c.fillRect(w*.3+o+a*w*.12,h*.15+b*w*.1,w*.09,w*.07));}
};

document.querySelectorAll('.letter').forEach((el, n) => {
  el.style.background = INK; el.style.animation = 'none';
  el.tabIndex = 0;
  const cv = document.createElement('canvas');
  cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:0';
  el.prepend(cv);
  const ctx = cv.getContext('2d'), st = {};
  const draw = (ms) => scenes[themes[n].scene](ctx, cv.width, cv.height, ms/1000, st);
  let lastMs = 0, playing = false, raf = 0;
  const fit = () => { cv.width = el.clientWidth; cv.height = el.clientHeight; draw(lastMs); };
  fit(); new ResizeObserver(fit).observe(el);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Real clip, if present, plays above the animation (only while hovered)
  const v = document.createElement('video');
  v.muted = true; v.loop = true; v.autoplay = false; v.playsInline = true; v.preload = 'auto';
  v.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1';
  v.addEventListener('error', () => v.remove());
  v.addEventListener('loadeddata', () => { if (!playing) v.currentTime = 0.05; });
  v.src = themes[n].file;
  el.prepend(v);

  const loop = (ms) => { if (!playing) return; lastMs = ms; draw(ms); raf = requestAnimationFrame(loop); };
  const start = () => {
    if (playing) return; playing = true;
    if (!reduce) raf = requestAnimationFrame(loop);
    v.play().catch(()=>{});
  };
  const stop = () => { playing = false; cancelAnimationFrame(raf); v.pause(); };

  el.addEventListener('mouseenter', start);
  el.addEventListener('mouseleave', stop);
  el.addEventListener('focus', start);
  el.addEventListener('blur', stop);
  el.addEventListener('touchstart', () => { playing ? stop() : start(); }, {passive:true});
});
