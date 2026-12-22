/* 音樂與音效：全部用 WebAudio 即時合成，沒有任何音檔。
   樂譜用簡譜寫：數字是音級，' 高八度，, 低八度，- 延長，. 休止；一格是一個八分音符，| 只是分隔。 */
(function(){
const DEG={1:0,2:2,3:4,4:5,5:7,6:9,7:11};
const CH={1:[0,4,7],2:[2,5,9],3:[4,7,16],4:[5,9,12],5:[7,14,19],6:[9,12,16]};
const hz=m=>440*Math.pow(2,(m-69)/12);
/* ---- 樂譜 ---- */
const SONG={
 lobby:{bpm:104,root:62,lead:'pluck',lv:.2,arp:.05,bass:.17,bp:'r...5.r.',wood:'x..x..x.',shake:'.x.x.x.x',form:'ABCDAB',
  A:["5 - 6 1' - 6 5 3|6 - 5 3 - 2 1 .|2 - 3 5 - 6 5 3|2 - - 3 2 1 6, .",'1625'],
  B:["5 - 6 1' - 2' 1' 6|5 - 6 3 - 5 3 .|2 - 3 5 3 2 1 6,|1 - - - . 5, 6, .",'1651'],
  C:["6 - 1' 6 5 6 - .|5 - 6 5 3 5 - .|2 3 5 3 2 3 2 1|2 - 5 - 2 - . .",'4125'],
  D:["6 - 1' 2' 1' 6 - .|5 - 6 1' 6 5 - .|3 5 6 5 3 2 3 5|2 - - - 5, 6, 1 2",'4165']},
 gacha:{bpm:138,root:60,lead:'toy',lv:.15,arp:.045,bass:.17,bp:'r.5.r.5.',wood:'x.xx..x.',shake:'x.x.x.xx',drum:'x...x...',form:'ABACAB',
  A:["1' . 5 . 6 5 3 5|1' . 5 . 6 . 5 .|6 . 1' . 6 5 3 2|5 . 2 3 5 . . .",'1145'],
  B:["3 . 5 . 6 1' 6 5|3 . 2 . 1 . 2 3|5 . 6 . 5 3 2 3|1 . 1' . 1 . . .",'1651'],
  C:["6 6 . 6 1' . 6 .|5 5 . 5 6 . 5 .|2 2 3 . 5 . 3 .|2 . 3 . 5 6 1' 2'",'4125']},
 book:{bpm:84,root:65,lead:'flute',lv:.13,arp:.06,bass:.13,bp:'r.......',form:'ABAC',
  A:["3 - - 5 - - 6 -|5 - - 3 - - - .|6 - - 1' - - 6 -|5 - - - - - . .",'1645'],
  B:["3 - - 5 - - 1' -|6 - - 5 - - 3 -|2 - - 3 - - 5 -|1 - - - - - . .",'1651'],
  C:["1' - - 6 - - 5 -|6 - - 5 - - 3 -|2 - 3 - 5 - 6 -|5 - - - - - . .",'4625']},
 search:{bpm:118,root:60,lead:'pluck',lv:.12,arp:0,bass:.18,bp:'r.r.r.rr',wood:'x...x.x.',shake:'x.x.x.x.',drum:'x.......',form:'AB',
  A:["6, 6, 1 6, 2 6, 1 6,|6, 6, 1 6, 3 2 1 6,|6, 6, 1 6, 2 6, 1 6,|3 - 2 - 1 - 6, -",'6666'],
  B:["1 1 2 1 3 1 2 1|2 2 3 2 5 2 3 2|3 3 5 3 6 3 5 3|6 - 5 - 3 - 2 -",'4566']},
 battle:{bpm:152,root:60,lead:'suona',lv:.105,arp:.045,bass:.2,bp:'r.rr5.r5',wood:'..x...x.',shake:'x.xxx.xx',drum:'x..xx.x.',gong:1,form:'ABACDB',
  A:["6 - 6 1' 6 5 3 5|6 - - 3 5 6 1' -|2' - 1' 6 5 - 3 5|6 - - - . 3 5 6",'6656'],
  B:["1' - 1' 2' 1' 6 5 6|5 - 5 6 5 3 2 3|5 3 5 6 1' 6 5 3|6 - - - 3' - 2' 1'",'4536'],
  C:["6 . 6 . 1' . 2' .|3' - 2' 1' 6 - . .|5 . 5 . 6 . 1' .|2' - 1' 6 5 - . .",'4655'],
  D:["3' 3' 2' 1' 2' - 1' 6|5 6 1' 2' 1' 6 5 3|6 - 5 3 6 - 5 3|6 . 6 . 6 - - -",'6566']}
};
SONG.danger={...SONG.battle,bpm:176,root:62,drum:'x.xxx.xx',wood:'x.x.x.x.',form:'DBCA'};
const JING={
 win:{bpm:150,root:62,lead:'suona',lv:.13,arp:.06,bass:.2,bp:'r.r.r.r.',drum:'x.x.xxx.',gong:1,form:'A',A:["5 5 5 1' - 5 1' 2'|3' - 2' 1' 2' - 3' -|1' - - - - - . .",'151']},
 lose:{bpm:88,root:60,lead:'flute',lv:.16,arp:.05,bass:.15,bp:'r.......',form:'A',A:["6 - 5 - 3 - 2 -|1 - 2 - 6, - - -|6, - - - . . . .",'646']},
 draw:{bpm:110,root:62,lead:'pluck',lv:.18,arp:.05,bass:.15,bp:'r...5...',form:'A',A:["3 - 5 - 3 - 5 -|2 - - - . . . .",'15']}
};
const TRIM={lobby:1.5,gacha:1.4,search:1.4,book:.95,battle:.85,danger:.9,'j-draw':1.6};
const cache=new Map();
function compile(s){ // 整首攤平成事件表 [拍點秒數, 樂器, 音高, 長度, 音量]
  if(cache.has(s))return cache.get(s);
  const q=60/s.bpm/2,ev=[];let g=0;
  [...s.form].forEach((sec,si)=>{const[mel,prog]=s[sec],T=mel.split('|').join(' ').trim().split(/\s+/),g0=g;
    if(T.length!==prog.length*8)throw Error('樂譜小節長度不對 '+sec);
    if(s.gong&&si%2===0)ev.push([g0*q,'gong',0,2.4,.09]);
    T.forEach((x,i)=>{if(x==='.'||x==='-')return;let n=1;while(T[i+n]==='-')n++;
      const m=s.root+DEG[x[0]]+12*((x.match(/'/g)||[]).length-(x.match(/,/g)||[]).length);ev.push([(g0+i)*q,s.lead,m,n*q*.96,s.lv*(i%8===0?1.12:i%2?.88:1)])});
    [...prog].forEach((c,b)=>{const ch=CH[c],r=s.root+ch[0]-(ch[0]>6?24:12);
      for(let i=0;i<8;i++){const t=(g0+b*8+i)*q,on=k=>s[k]&&s[k][i]==='x';
        if(s.bp[i]==='r'||s.bp[i]==='5')ev.push([t,'bass',(s.bp[i]==='5'?r+7:r)-(s.root>=65?12:0),q*(s.bp==='r.......'?6:1.5),s.bass]);
        if(s.arp&&i%2===(s.bpm<90?0:1))ev.push([t,'soft',s.root+ch[(i>>1)%3],q*1.6,s.arp]);
        if(on('wood'))ev.push([t,'wood',i%4?74:81,.08,.06]);if(on('shake'))ev.push([t,'shake',0,.05,i%2?.022:.035]);if(on('drum'))ev.push([t,'drum',0,.22,i===0?.3:.2])}});
    g+=T.length});
  ev.sort((a,b)=>a[0]-b[0]);const o={ev,len:g*q};cache.set(s,o);return o}
/* ---- 樂器 ---- */
const NB=new WeakMap();
function noise(c){let b=NB.get(c);if(!b){b=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=b.getChannelData(0);let x=12345;for(let i=0;i<d.length;i++){x=(x*1103515245+12345)&0x7fffffff;d[i]=x/0x3fffffff-1}NB.set(c,b)}return b}
function env(c,out,t,a,d,v,sus){const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(v,.0002),t+a);if(sus){g.gain.setValueAtTime(Math.max(v,.0002),t+Math.max(a,d-.06));g.gain.exponentialRampToValueAtTime(.0001,t+d+.05)}else g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(a+.01,d));g.connect(out);return g}
function osc(c,out,type,f,t,d,f2){const o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);o.connect(out);o.start(t);o.stop(t+d+.1);return o}
function filt(c,out,type,f,q=1){const b=c.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;b.connect(out);return b}
function hiss(c,out,t,d,v,type,f,q,f2){const s=c.createBufferSource();s.buffer=noise(c);const F=filt(c,env(c,out,t,.004,d,v),type,f,q);if(f2){F.frequency.setValueAtTime(f,t);F.frequency.exponentialRampToValueAtTime(f2,t+d)}s.connect(F);s.start(t,(t*7.3)%1.2);s.stop(t+d+.1)}
const V={
 pluck(c,o,t,m,d,v){const f=hz(m),e=env(c,o,t,.004,Math.min(1.1,d+.45),v);osc(c,e,'triangle',f,t,1.2);osc(c,env(c,o,t,.002,.16,v*.45),'square',f*2,t,.2);hiss(c,o,t,.02,v*.3,'bandpass',3000,1)},
 toy(c,o,t,m,d,v){const f=hz(m+12);osc(c,env(c,o,t,.003,.32,v),'sine',f,t,.4);osc(c,env(c,o,t,.002,.1,v*.4),'triangle',f*3,t,.15)},
 soft(c,o,t,m,d,v){osc(c,env(c,o,t,.02,d,v),'triangle',hz(m),t,d)},
 flute(c,o,t,m,d,v){const f=hz(m),e=env(c,o,t,.07,d,v,1),a=osc(c,e,'sine',f,t,d);osc(c,env(c,o,t,.07,d,v*.22,1),'triangle',f*2,t,d);vib(c,a,t,d,f*.008);hiss(c,o,t,.08,v*.12,'bandpass',f*2,2)},
 suona(c,o,t,m,d,v){const f=hz(m),e=env(c,o,t,.018,d,v,1),b=filt(c,filt(c,e,'lowpass',3800,.7),'peaking',1500,1.2);b.gain.value=8;const a=osc(c,b,'sawtooth',f*.975,t,d);a.frequency.exponentialRampToValueAtTime(f,t+.05);const s=osc(c,b,'square',f,t,d);s.detune.value=6;if(d>.3)vib(c,a,t+.14,d-.1,f*.013)},
 bass(c,o,t,m,d,v){const e=env(c,o,t,.008,d,v);osc(c,filt(c,e,'lowpass',700,.8),'sawtooth',hz(m),t,d);osc(c,e,'sine',hz(m),t,d)},
 wood(c,o,t,m,d,v){osc(c,env(c,o,t,.001,.07,v),'sine',hz(m+12),t,.08);osc(c,env(c,o,t,.001,.03,v*.6),'square',hz(m+19),t,.05)},
 shake(c,o,t,m,d,v){hiss(c,o,t,.045,v,'highpass',7000,.7)},
 drum(c,o,t,m,d,v){osc(c,env(c,o,t,.002,.26,v),'sine',150,t,.24,48);hiss(c,o,t,.05,v*.35,'lowpass',900,.7)},
 gong(c,o,t,m,d,v){[1,1.47,1.98,2.44,3.16].forEach((r,i)=>osc(c,env(c,o,t,.006,d/(1+i*.35),v/(1+i*.5)),'sine',196*r,t,d,190*r));hiss(c,o,t,.5,v*.5,'bandpass',4200,.8)}
};
function vib(c,o,t,d,amt){const l=c.createOscillator(),g=c.createGain();l.frequency.value=5.6;g.gain.value=amt;l.connect(g).connect(o.frequency);l.start(Math.max(0,t));l.stop(t+d+.1)}
/* ---- 音效 ---- */
const N=(f,at,d,v,type='triangle')=>(c,o,t)=>osc(c,env(c,o,t+at,.004,d,v),type,f,t+at,d);
const run=(...a)=>(c,o,t)=>a.forEach(f=>f(c,o,t));
const arp=(fs,gap,d,v,type)=>run(...fs.map((f,i)=>N(f,i*gap,d,v,type)));
const S={
 tap:N(620,0,.05,.13),tab:run(N(494,0,.06,.12),N(740,.05,.08,.12)),open:run(N(392,0,.08,.12),N(587,.06,.12,.12)),close:run(N(587,0,.07,.1),N(392,.05,.1,.1)),
 error:run(N(196,0,.14,.13,'square'),N(165,.13,.2,.13,'square')),
 pay:(c,o,t)=>[0,.07,.14,.2].forEach((x,i)=>{N(1760+i*220,x,.12,.09,'sine')(c,o,t);N(2640+i*300,x,.08,.05,'square')(c,o,t)}),
 coins:(c,o,t)=>{for(let i=0;i<9;i++){N(1480+((i*37)%7)*190,.05*i,.14,.09,'sine')(c,o,t)}},
 board:(c,o,t)=>{for(let i=0;i<5;i++)hiss(c,o,t+i*.05,.05,.12,'bandpass',900+i*250,1.5)},
 poke:(c,o,t)=>{hiss(c,o,t,.09,.42,'bandpass',1900,.9,700);osc(c,env(c,o,t,.002,.1,.3),'sine',210,t,.1,90)},
 t0:N(523,.09,.14,.12),t1:run(N(587,.09,.13,.13),N(784,.17,.18,.13)),t2:run(N(659,.09,.12,.14),N(880,.16,.12,.14),N(1047,.23,.22,.14)),
 t3:(c,o,t)=>arp([523,659,784,1047,1319],.065,.26,.14)(c,o,t+.09),
 t4:(c,o,t)=>{arp([587,740,880,1175,1480],.07,.45,.14)(c,o,t+.09);hiss(c,o,t+.1,.7,.07,'highpass',5000,.7)},
 t5:(c,o,t)=>{V.gong(c,o,t+.05,0,2.2,.16);arp([523,659,784,1047,1319,1568,2093],.075,.6,.14)(c,o,t+.12);hiss(c,o,t+.2,1.1,.07,'highpass',6000,.7)},
 t6:(c,o,t)=>{V.drum(c,o,t+.02,0,.3,.5);V.gong(c,o,t+.08,0,3,.2);arp([392,523,659,784,1047,1319,1568,2093,2637],.08,.9,.13)(c,o,t+.2);[523,659,784,1047].forEach(f=>osc(c,env(c,o,t+1,.03,1.6,.07),'sawtooth',f,t+1,1.6));for(let i=0;i<14;i++)N(2093+((i*53)%11)*170,1+i*.07,.2,.04,'sine')(c,o,t)},
 pick:(c,o,t)=>{hiss(c,o,t,.05,.16,'highpass',2500,.7);N(700,.01,.06,.1)(c,o,t)},drop:(c,o,t)=>{hiss(c,o,t,.05,.14,'highpass',1800,.7);N(440,.01,.08,.1)(c,o,t)},
 s0:(c,o,t)=>{V.drum(c,o,t,0,.2,.3);N(330,0,.1,.08,'sawtooth')(c,o,t)},s1:run(N(1046,0,.18,.1,'sine'),N(1568,.02,.22,.07,'sine')),s2:(c,o,t)=>hiss(c,o,t,.2,.26,'bandpass',800,2,4200),
 commit:(c,o,t)=>{V.wood(c,o,t,70,.1,.26);V.wood(c,o,t+.08,77,.1,.26);hiss(c,o,t,.08,.14,'highpass',2200,.7)},
 found:(c,o,t)=>{V.gong(c,o,t,0,2.2,.2);[0,.13,.26].forEach(x=>V.drum(c,o,t+x,0,.2,.45))},
 flip:(c,o,t)=>hiss(c,o,t,.24,.26,'bandpass',600,1.4,3200),
 tick:N(880,0,.06,.16,'square'),tick0:run(N(1175,0,.09,.18,'square'),N(1175,.12,.09,.18,'square')),
 hit金:(c,o,t)=>{[1240,1870,2790,3650].forEach((f,i)=>osc(c,env(c,o,t,.002,.5/(1+i*.4),.15/(1+i*.5)),'square',f,t,.5));V.drum(c,o,t,0,.2,.4)},
 hit木:(c,o,t)=>{V.wood(c,o,t,58,.1,.5);V.wood(c,o,t+.06,53,.1,.4);hiss(c,o,t+.02,.18,.22,'bandpass',2600,.8,900);V.drum(c,o,t,0,.2,.35)},
 hit水:(c,o,t)=>{hiss(c,o,t,.5,.4,'bandpass',2400,.8,350);[0,.07,.13].forEach((x,i)=>osc(c,env(c,o,t+x,.003,.12,.14),'sine',420+i*160,t+x,.12,900+i*220));V.drum(c,o,t,0,.2,.3)},
 hit火:(c,o,t)=>{hiss(c,o,t,.55,.5,'lowpass',500,.8,3200);osc(c,env(c,o,t,.01,.4,.16),'sawtooth',95,t,.4,45);for(let i=0;i<6;i++)hiss(c,o,t+.1+i*.06,.02,.2,'highpass',3500,.8)},
 hit土:(c,o,t)=>{V.drum(c,o,t,0,.3,.7);osc(c,env(c,o,t,.004,.5,.35),'sine',72,t,.5,34);for(let i=0;i<5;i++)hiss(c,o,t+.08+i*.055,.05,.24,'lowpass',700,.9)},
 crit:run(N(988,0,.1,.13,'square'),N(1319,.07,.1,.13,'square'),N(1976,.14,.24,.13,'square')),
 block:(c,o,t)=>{osc(c,env(c,o,t,.002,.35,.18),'triangle',620,t,.35);osc(c,env(c,o,t,.002,.25,.12),'square',931,t,.25)},
 slurp:(c,o,t)=>{hiss(c,o,t,.32,.22,'bandpass',500,4,1500);[.1,.18,.25].forEach((x,i)=>osc(c,env(c,o,t+x,.003,.06,.16),'sine',300+i*70,t+x,.06,620+i*90))}
};
/* 每個音效的音量校正（依實測峰值算出） */
const GAIN={tap:4.0,tab:2.3,open:2.1,close:2.6,error:2.0,pay:2.4,coins:3.2,board:5.0,poke:2.9,t0:3.0,t1:2.8,t2:2.9,t3:3.0,t4:3.0,t5:1.9,t6:1.7,pick:4.7,drop:4.3,s0:3.4,s1:5.0,s2:10.0,commit:1.3,found:1.3,flip:10.0,tick:4.5,tick0:1.8,hit金:3.9,hit木:1.9,hit水:3.6,hit火:5.8,hit土:2.5,crit:3.2,block:4.3,slurp:2.3};
/* ---- 播放器 ---- */
const LS='baodao-audio';let set={m:.7,s:.8,off:false};try{set={...set,...JSON.parse(localStorage.getItem(LS)||'{}')}}catch(e){}
let ctx=null,mg,sg,cur=null,want=null,iv=null;
function graph(c){const comp=c.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=5;comp.connect(c.destination);const rev=c.createConvolver(),L=c.sampleRate*1.1|0,b=c.createBuffer(2,L,c.sampleRate);for(let k=0;k<2;k++){const d=b.getChannelData(k);let x=777+k*99;for(let i=0;i<L;i++){x=(x*1103515245+12345)&0x7fffffff;d[i]=(x/0x3fffffff-1)*Math.pow(1-i/L,3.2)}}rev.buffer=b;const wet=c.createGain();wet.gain.value=.16;rev.connect(wet).connect(comp);const M=c.createGain(),S0=c.createGain();[M,S0].forEach(g=>{g.connect(comp);g.connect(rev)});return{M,S0}}
function vol(){if(!ctx)return;const t=ctx.currentTime;mg.gain.setTargetAtTime(set.off?0:set.m*1.1,t,.05);sg.gain.setTargetAtTime(set.off?0:set.s,t,.02)}
function save(){try{localStorage.setItem(LS,JSON.stringify(set))}catch(e){}vol()}
function unlock(){if(!ctx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{ctx=new A()}catch(e){return}const g=graph(ctx);mg=g.M;sg=g.S0;vol();if(want){const w=want;want=null;music(w)}}if(ctx.state!=='running'&&!document.hidden)ctx.resume().catch(()=>{})}
function stop(f=.45){if(!cur)return;const c=cur;cur=null;clearInterval(iv);const t=ctx.currentTime;c.g.gain.cancelScheduledValues(t);c.g.gain.setTargetAtTime(0,t,f/3);setTimeout(()=>c.g.disconnect(),f*1000+400)}
function start(s,loop,name){const g=ctx.createGain();g.gain.value=TRIM[name]||1;g.connect(mg);const p=compile(s),me=cur={g,name,t0:ctx.currentTime+.12,i:0};
  const pump=()=>{if(cur!==me)return;const until=ctx.currentTime+(document.hidden?1.6:.35);for(;;){if(me.i>=p.ev.length){if(!loop){if(ctx.currentTime>me.t0+p.len+1)stop();return}me.i=0;me.t0+=p.len}const e=p.ev[me.i],t=me.t0+e[0];if(t>until)return;if(t>ctx.currentTime-.05)V[e[1]](ctx,g,Math.max(t,ctx.currentTime),e[2],e[3],e[4]);me.i++}};
  pump();clearInterval(iv);iv=setInterval(pump,90)}
function play(c,out,n,t){const g=c.createGain();g.gain.value=GAIN[n]||1;g.connect(out);S[n](c,g,t)}
function music(n){if(!ctx){want=n;return}if(cur&&cur.name===n)return;stop();if(n&&SONG[n])start(SONG[n],true,n)}
function jingle(n){if(!ctx)return;stop(.2);start(JING[n],false,'j-'+n)}
function sfx(n){if(!ctx||set.off||!S[n]||ctx.state!=='running')return;try{play(ctx,sg,n,ctx.currentTime+.005)}catch(e){}}
['pointerdown','keydown','touchend'].forEach(e=>addEventListener(e,unlock,{capture:true,passive:true}));
document.addEventListener('visibilitychange',()=>{if(ctx)document.hidden?ctx.suspend():ctx.resume().catch(()=>{})});
window.AUDIO={music,jingle,sfx,get:()=>({...set}),set(k,v){set[k]=v;save()},now:()=>cur&&cur.name,_:{SONG,JING,S,V,TRIM,compile,graph,play}};
})();
