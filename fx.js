/* 特效：一張蓋在最上層的畫布，有粒子時才動，沒有就停。系統設定「減少動態效果」時全部不播 */
(function(){
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,R=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),T=Math.PI*2,pick=a=>a[Math.random()*a.length|0];
let cv,g,W=0,H=0,D=1,P=[],on=false,last=0,amb=null;
const COL={金:['#fff6cf','#ffd65a','#e0a020','#ffffff'],木:['#6fd08a','#2f9a5e','#bfe88a','#1f7d4a'],水:['#bdeaff','#4fb0ea','#1c7ac4','#ffffff'],火:['#fff0a8','#ffb03a','#ff6a2a','#e0301c'],土:['#d8b07a','#a8713c','#7a4c26','#f0d9ae'],gold:['#fff6cf','#ffd65a','#e9a820','#ffffff'],fest:['#e4472f','#edb535','#2f9a70','#2f74c8','#f8f1dc','#e58a9a']};
const coin=new Image();coin.src='ui/ic-coin.svg';
const glows={};
function glow(c){if(glows[c])return glows[c];const s=document.createElement('canvas');s.width=s.height=64;const x=s.getContext('2d'),r=x.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,c);r.addColorStop(.35,c+'aa');r.addColorStop(1,c+'00');x.fillStyle=r;x.fillRect(0,0,64,64);return glows[c]=s}
function init(){if(cv)return;cv=document.createElement('canvas');cv.id='fx';cv.setAttribute('aria-hidden','true');document.body.append(cv);g=cv.getContext('2d');const fit=()=>{D=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D};fit();addEventListener('resize',fit)}
const at=e=>{if(!e)return[W/2,H/2];if(Array.isArray(e))return e;const b=e.getBoundingClientRect();return[b.left+b.width/2,b.top+b.height/2,b.width,b.height]};
/* 一顆粒子：x y vx vy、gr 重力、dr 阻力、s 大小、a 角度、va 轉速、l 壽命（秒）、c 顏色、t 樣子、w 延遲 */
function add(o){if(P.length>900)P.shift();P.push({gr:0,dr:.98,s:6,a:R(T),va:R(-6,6),l:1,m:0,w:0,vx:0,vy:0,...o});if(!on){on=true;last=performance.now();requestAnimationFrame(loop)}}
const draw={
  dot(p,k){g.globalAlpha=k;g.fillStyle=p.c;g.beginPath();g.arc(0,0,p.s*(.4+.6*k),0,T);g.fill()},
  glow(p,k){g.globalCompositeOperation='lighter';g.globalAlpha=k;const s=p.s*(p.grow?2-k:.5+.5*k);g.drawImage(glow(p.c),-s,-s,s*2,s*2)},
  spark(p,k){g.globalCompositeOperation='lighter';g.globalAlpha=k;g.rotate(-p.a+Math.atan2(p.vy,p.vx));const n=Math.min(46,Math.hypot(p.vx,p.vy)*.05)+4;g.strokeStyle=p.c;g.lineWidth=p.s*k;g.lineCap='round';g.beginPath();g.moveTo(-n,0);g.lineTo(0,0);g.stroke()},
  shard(p,k){g.globalAlpha=Math.min(1,k*2);g.scale(1,Math.cos(p.a*1.7));g.fillStyle=p.c;g.beginPath();g.moveTo(-p.s,-p.s*.5);g.lineTo(p.s,-p.s*.2);g.lineTo(-p.s*.1,p.s);g.closePath();g.fill();g.fillStyle='#ffffff70';g.beginPath();g.moveTo(-p.s,-p.s*.5);g.lineTo(p.s,-p.s*.2);g.lineTo(0,0);g.fill()},
  leaf(p,k){g.globalAlpha=Math.min(1,k*2);g.scale(1,.35+.65*Math.abs(Math.cos(p.a*.9)));g.fillStyle=p.c;g.beginPath();g.moveTo(-p.s,0);g.quadraticCurveTo(0,-p.s*.9,p.s,0);g.quadraticCurveTo(0,p.s*.9,-p.s,0);g.fill();g.strokeStyle='#ffffff80';g.lineWidth=1;g.beginPath();g.moveTo(-p.s*.8,0);g.lineTo(p.s*.8,0);g.stroke()},
  petal(p,k){g.globalAlpha=Math.min(.95,k*3);g.scale(1,.4+.6*Math.abs(Math.cos(p.a*.7)));for(let i=0;i<5;i++){g.rotate(T/5);g.fillStyle=p.c;g.beginPath();g.ellipse(0,-p.s*.62,p.s*.36,p.s*.6,0,0,T);g.fill()}g.fillStyle='#d8574a';g.beginPath();g.arc(0,0,p.s*.24,0,T);g.fill()},
  drop(p,k){g.globalAlpha=Math.min(1,k*2);g.rotate(-p.a+Math.atan2(p.vy,p.vx)-Math.PI/2);g.fillStyle=p.c;g.beginPath();g.moveTo(0,-p.s*1.6);g.quadraticCurveTo(p.s,0,0,p.s*.7);g.quadraticCurveTo(-p.s,0,0,-p.s*1.6);g.fill();g.fillStyle='#ffffffb0';g.beginPath();g.arc(-p.s*.15,0,p.s*.18,0,T);g.fill()},
  rock(p,k){g.globalAlpha=Math.min(1,k*3);g.fillStyle=p.c;g.beginPath();for(let i=0;i<6;i++){const a=i*T/6,r=p.s*(.7+.3*((i*7+p.q)%3)/2);g[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fill();g.fillStyle='#ffffff40';g.beginPath();g.moveTo(-p.s*.6,-p.s*.3);g.lineTo(p.s*.2,-p.s*.7);g.lineTo(0,0);g.fill()},
  conf(p,k){g.globalAlpha=Math.min(1,k*3);g.scale(1,Math.cos(p.a*2.3));g.fillStyle=p.c;g.fillRect(-p.s*.6,-p.s*.36,p.s*1.2,p.s*.72)},
  star(p,k){g.globalCompositeOperation='lighter';g.globalAlpha=k;const s=p.s*Math.sin(Math.min(1,k*1.4)*Math.PI*.5)*(1+.3*Math.sin(p.m*18));g.fillStyle=p.c;g.beginPath();for(let i=0;i<8;i++){const a=i*T/8,r=i%2?s*.18:s;g[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fill()},
  ring(p,k){g.globalAlpha=k;g.rotate(-p.a);g.strokeStyle=p.c;g.lineWidth=p.s*k+.5;g.beginPath();const r=p.r*(1-(k*k));g.ellipse(0,0,r,r*(p.flat||1),0,0,T);g.stroke()},
  slash(p,k){g.globalCompositeOperation='lighter';g.globalAlpha=k;g.rotate(-p.a+p.dir);const n=1-k,r=p.r;g.fillStyle=p.c;g.beginPath();g.ellipse(0,0,r,r*.16*k+1,0,0,T);g.fill();g.globalAlpha=k*.9;g.fillStyle='#fff';g.beginPath();g.ellipse(r*(n-.5)*.5,0,r*.8,r*.045*k+.6,0,0,T);g.fill()},
  bolt(p,k){g.globalCompositeOperation='lighter';g.globalAlpha=k;g.rotate(-p.a);for(const[w,c]of[[p.s*2.4,p.c],[p.s*.8,'#fff']]){g.strokeStyle=c;g.lineWidth=w*k+.4;g.lineJoin='bevel';g.beginPath();p.pts.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x,y));g.stroke()}},
  hex(p,k){g.globalAlpha=k*.9;g.rotate(-p.a);const r=p.r*(1.15-.15*k);g.strokeStyle=p.c;g.lineWidth=3;g.fillStyle=p.c+'22';for(const q of[1,.72,.44]){g.beginPath();for(let i=0;i<6;i++){const a=i*T/6+T/12;g[i?'lineTo':'moveTo'](Math.cos(a)*r*q,Math.sin(a)*r*q)}g.closePath();g.fill();g.stroke()}},
  coin(p,k){g.globalAlpha=Math.min(1,k*4);g.rotate(-p.a);const s=p.s;g.scale(Math.cos(p.a)*.85+.15*Math.sign(Math.cos(p.a)),1);if(coin.complete&&coin.naturalWidth)g.drawImage(coin,-s,-s,s*2,s*2);else{g.fillStyle='#ffd65a';g.beginPath();g.arc(0,0,s,0,T);g.fill()}},
  plus(p,k){g.globalAlpha=Math.min(1,k*2);g.rotate(-p.a);g.fillStyle=p.c;const s=p.s;g.fillRect(-s*.28,-s,s*.56,s*2);g.fillRect(-s,-s*.28,s*2,s*.56)}
};
function loop(t){
  const dt=Math.max(0,Math.min(.04,(t-last)/1000));last=t;g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);if(amb)amb(dt);
  for(let i=P.length-1;i>=0;i--){const p=P[i];if(p.w>0){p.w-=dt;continue}p.m+=dt;const k=1-p.m/p.l;if(k<=0){P.splice(i,1);p.end&&p.end();continue}
    if(p.to){const e=1-k,f=e*e*(3-2*e),[tx,ty]=p.to;p.x=p.x0+(tx-p.x0)*f+Math.sin(e*Math.PI)*p.bx;p.y=p.y0+(ty-p.y0)*f-Math.sin(e*Math.PI)*p.by}
    else{const f=Math.pow(p.dr,dt*60);p.vx*=f;p.vy=p.vy*f+p.gr*dt;if(p.sway)p.vx+=Math.sin(p.m*2.2+p.q)*p.sway*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}
    p.a+=p.va*dt;g.save();g.translate(p.x,p.y);g.rotate(p.a);draw[p.t](p,k);g.restore()}
  if(P.length||amb)requestAnimationFrame(loop);else{on=false;g.clearRect(0,0,W,H)}
}
const ready=f=>(...a)=>{if(calm())return;init();return f(...a)};
const spray=(n,x,y,v,o)=>{for(let i=0;i<n;i++){const a=o.dir===undefined?R(T):o.dir+R(-1,1)*(o.fan||.5),q=v*R(.35,1);add({x:x+R(-1,1)*(o.jit||0),y:y+R(-1,1)*(o.jit||0),vx:Math.cos(a)*q,vy:Math.sin(a)*q,q:R(9)|0,...o,s:o.s*R(.55,1.25),l:o.l*R(.6,1.2),c:Array.isArray(o.c)?pick(o.c):o.c})}};
const FX={
  calm,
  ring:ready((e,c='#fff',r=120,s=7,flat=1)=>{const[x,y]=at(e);add({t:'ring',x,y,c,r,s,l:.55,flat})}),
  /* 五行命中：power 0 到 1，越痛越大 */
  hit:ready((e,el,pw=.5)=>{const[x,y,w=160]=at(e),n=q=>Math.round(q*(.5+pw)),c=COL[el];add({t:'glow',x,y,c:c[1],s:w*(.7+pw*.6),l:.34,grow:1});add({t:'ring',x,y,c:c[0],r:w*(.8+pw*.5),s:8,l:.5});
    if(el==='金'){spray(n(26),x,y,620,{t:'shard',s:9,l:.9,c,gr:900,dr:.95});spray(n(22),x,y,900,{t:'spark',s:3,l:.4,c,dr:.93});add({t:'slash',x,y,c:'#ffe27a',r:w*1.1,dir:-.6,l:.28});add({t:'slash',x,y,c:'#ffffff',r:w*.9,dir:.7,l:.28,w:.07})}
    if(el==='木'){spray(n(34),x,y,430,{t:'leaf',s:11,l:1.3,c,gr:150,dr:.95,sway:260});spray(n(10),x,y,300,{t:'dot',s:4,l:.7,c:['#e8ffc8']})}
    if(el==='水'){spray(n(34),x,y,520,{t:'drop',s:7,l:.9,c,gr:1100,dr:.985,dir:-Math.PI/2,fan:1.5});for(let i=0;i<3;i++)add({t:'ring',x,y:y+w*.35,c:'#bdeaff',r:w*(.7+i*.25),s:4,l:.7,flat:.32,w:i*.1})}
    if(el==='火'){spray(n(34),x,y,230,{t:'glow',s:30,l:.75,c,gr:-420,dr:.94,jit:w*.2});spray(n(22),x,y,480,{t:'spark',s:3,l:.8,c,gr:-120,dr:.96})}
    if(el==='土'){spray(n(24),x,y,560,{t:'rock',s:11,l:1.05,c,gr:1500,dr:.985,dir:-Math.PI/2,fan:1.3});spray(n(16),x,y+w*.2,190,{t:'glow',s:34,l:.7,c:['#d8b07a'],grow:1,dr:.93});add({t:'ring',x,y:y+w*.4,c:'#f0d9ae',r:w,s:9,l:.5,flat:.28})}}),
  stance:ready((e,s)=>{const[x,y,w=160]=at(e);if(s===0)add({t:'slash',x,y,c:'#ff8a6a',r:w*1.05,dir:-.75,l:.3});if(s===1)add({t:'hex',x,y,c:'#7fc4ff',r:w*.62,l:.75});if(s===2){const pts=[];let q=x>W/2?w*.8:-w*.8;for(let i=0;i<8;i++)pts.push([q*(1-i/3.5),-w*.8+i*w*.23+R(-14,14)]);add({t:'bolt',x,y,c:'#b98cff',s:7,pts,l:.36})}}),
  heal:ready(e=>{const[x,y,w=140]=at(e);for(let i=0;i<12;i++)add({t:'plus',x:x+R(-.45,.45)*w,y:y+R(0,.5)*w,vy:-R(60,150),c:pick(['#8ff0b4','#d6ffe2','#4fcf86']),s:R(5,10),l:R(.7,1.2),va:0,w:R(.4)})}),
  link:ready(e=>{const[x,y,w=140]=at(e);for(let i=0;i<16;i++){const a=i*T/16;add({t:'star',x:x+Math.cos(a)*w*.55,y:y+Math.sin(a)*w*.7,vx:-Math.cos(a)*60,vy:-Math.sin(a)*60,c:i%2?'#ffd65a':'#ff8a7a',s:R(7,13),l:.8,w:i*.02})}}),
  /* 翻開一張卡：等級越高越華麗 */
  flip:ready((e,t)=>{const[x,y,w=100]=at(e),c=['#d5e8de','#7fb4f0','#ff8a86','#c79bff','#e8f6ff','#ffd65a','#b9f1ff'][t];spray(8+t*3,x,y,260+t*40,{t:'shard',s:6+t,l:.7,c:[c,'#ffffff',c],gr:700,dr:.95});add({t:'ring',x,y,c,r:w*(.8+t*.12),s:4+t,l:.45});if(t>2)spray(6+t*3,x,y,220+t*50,{t:'star',s:9+t,l:.9,c:[c,'#ffffff'],dr:.93});if(t>3)add({t:'glow',x,y,c,s:w*1.5,l:.6,grow:1})}),
  sparkle:ready((e,c=COL.gold,n=26)=>{const[x,y,w=140,h=160]=at(e);for(let i=0;i<n;i++)add({t:'star',x:x+R(-.6,.6)*w,y:y+R(-.5,.6)*h,vy:-R(20,90),c:pick(c),s:R(6,15),l:R(.6,1.3),w:R(.6)})}),
  flame:ready(e=>{const[x,y,w=200]=at(e);for(let i=0;i<46;i++)add({t:'glow',x:x+R(-.42,.42)*w,y:y+R(20),vy:-R(120,360),vx:R(-40,40),c:pick(COL.火),s:R(16,42),l:R(.5,1),dr:.97,w:R(.35)});spray(26,x,y,520,{t:'spark',s:3,l:.9,c:COL.火,dir:-Math.PI/2,fan:.9,gr:260})}),
  dust:ready(e=>{const[x,y,w=60]=at(e);for(let i=0;i<14;i++){const a=i*T/14;add({t:'glow',x:x+Math.cos(a)*w*.4,y:y+Math.sin(a)*w*.4,vx:Math.cos(a)*120,vy:Math.sin(a)*120,c:'#f0d9ae',s:20,l:.5,dr:.9,grow:1})}add({t:'ring',x,y,c:'#e4472f',r:w*1.3,s:7,l:.45})}),
  confetti:ready((n=110)=>{for(let i=0;i<n;i++)add({t:'conf',x:R(W),y:-20-R(H*.4),vy:R(150,330),vx:R(-50,50),c:pick(COL.fest),s:R(8,14),l:R(2.4,4.2),gr:30,sway:120,q:R(9),va:R(-7,7)})}),
  petals:ready((n=60)=>{for(let i=0;i<n;i++)add({t:'petal',x:R(W),y:-20-R(H*.5),vy:R(80,170),vx:R(-20,40),c:'#fff8f4',s:R(9,15),l:R(3.5,6),sway:90,q:R(9),va:R(-2,2)})}),
  firework:ready((x=R(W*.15,W*.85),y=R(H*.12,H*.42),c)=>{c=c||pick([COL.gold,COL.水,COL.火,COL.木,['#ffb8ea','#d59aff','#ffffff']]);const n=54;add({t:'glow',x,y,c:c[1],s:150,l:.5,grow:1});for(let i=0;i<n;i++){const a=i*T/n,v=(i%3?300:190)*R(.9,1.1);add({t:'spark',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,c:pick(c),s:3.4,l:R(.9,1.5),gr:150,dr:.962});if(i%3===0)add({t:'star',x,y,vx:Math.cos(a)*v*.8,vy:Math.sin(a)*v*.8,c:'#ffffff',s:7,l:R(.8,1.3),gr:120,dr:.96,w:.12})}}),
  show(n=5,gap=360){if(calm())return;for(let i=0;i<n;i++)setTimeout(()=>FX.firework(),i*gap)},
  /* 金幣從某個東西飛進錢包 */
  coins:ready((from,to,n=12)=>{const[x,y]=at(from),b=at(to);for(let i=0;i<n;i++)add({t:'coin',x0:x+R(-30,30),y0:y+R(-18,18),x,y,to:[b[0]-(b[2]||0)*.34,b[1]],bx:R(-90,90),by:R(30,130),s:R(11,15),l:R(.65,.95),w:i*.045,va:R(6,12),end:i===n-1?()=>to&&to.classList&&(to.classList.remove('pop'),void to.offsetWidth,to.classList.add('pop')):null})}),
  /* 大廳的環境：白天飄油桐花，晚上飛螢火蟲 */
  ambient(kind,box){amb=null;if(!kind||calm())return;init();let acc=0;const b=()=>box.getBoundingClientRect();
    amb=dt=>{if(!box.isConnected){amb=null;return}acc+=dt;const q=b();if(kind==='petal'&&acc>.9){acc=0;add({t:'petal',x:q.left+R(q.width),y:q.top-10,vy:R(26,52),vx:R(-8,22),c:'#fffaf6',s:R(6,10),l:R(7,11),sway:26,q:R(9),va:R(-1,1),dr:1})}
      if(kind==='fly'&&acc>.55){acc=0;add({t:'glow',x:q.left+R(q.width),y:q.top+q.height*R(.35,.95),vx:R(-24,24),vy:R(-22,8),c:'#ffd98a',s:R(6,13),l:R(2.4,4.4),sway:44,q:R(9),dr:1})}};
    if(!on){on=true;last=performance.now();requestAnimationFrame(loop)}},
  clear(){P=[];amb=null}
};
window.FX=FX;
})();
