const cv=document.createElement('canvas');cv.id='stars';document.body.prepend(cv);
const c=cv.getContext('2d');let W,H,S=[],shoot=null;
const fit=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight;S=Array.from({length:Math.floor(W*H/5000)},()=>({x:Math.random()*W,y:Math.random()*H,z:Math.random()*.8+.2,p:Math.random()*6}));};
fit();addEventListener('resize',fit);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let my=0;addEventListener('scroll',()=>{my=scrollY});
function draw(t){
  c.fillStyle='#07060d';c.fillRect(0,0,W,H);
  const g=c.createRadialGradient(W*.8,H*.2,0,W*.8,H*.2,W*.6);g.addColorStop(0,'rgba(255,43,214,.10)');g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(0,0,W,H);
  const g2=c.createRadialGradient(W*.15,H*.85,0,W*.15,H*.85,W*.5);g2.addColorStop(0,'rgba(39,243,230,.08)');g2.addColorStop(1,'transparent');c.fillStyle=g2;c.fillRect(0,0,W,H);
  S.forEach(s=>{const y=(s.y-my*s.z*.3+H*10)%H;const a=.4+.6*Math.abs(Math.sin(t/1000*s.z+s.p));
    c.fillStyle=`rgba(${s.z>.7?'200,255,250':'255,220,240'},${a})`;c.fillRect(s.x,y,s.z*2,s.z*2);});
  if(!shoot&&Math.random()<.004)shoot={x:Math.random()*W,y:Math.random()*H*.4,l:0};
  if(shoot){c.strokeStyle='rgba(39,243,230,.8)';c.lineWidth=2;c.beginPath();c.moveTo(shoot.x,shoot.y);c.lineTo(shoot.x-shoot.l*.6,shoot.y-shoot.l*.3);c.stroke();shoot.x+=14;shoot.y+=7;shoot.l+=4;if(shoot.x>W+100||shoot.y>H)shoot=null;}
  if(!reduce)requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
