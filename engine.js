/* 遊戲規則：純計算，不碰畫面與網路。兩邊玩家各自計算，結果一定相同。 */
(function(root){
const CFG={
  TEA_MAX:100, TEA_COST:2,          // 珍奶（體力）上限、每場消耗
  FREE_PULLS:50, PULL_SIZE:10, PULL_PRICE:1000, WIN_COINS:100,
  PITY:100,                         // 連續這麼多抽沒有金卡以上，就保證一張金卡
  EVENT_RATE:.25,                   // 節慶期間，每張卡有這個機率來自節慶卡
  FUSE:5,                           // 幾張同等級合成一張高一級
  BOT_WAIT:20, BOT_COINS:50, BOT_MAX:10, // 等幾秒改由電腦補位、補位獎金、每天有獎金的場數
  RANK_WIN:25, RANK_LOSE:15,
  STAR:.06, STAR_MAX:5,             // 升星：每顆星攻守各加多少、最多幾顆
  CHAIN:.25,                        // 同鄉連線：接著打同縣市的卡，攻擊力加成
  NIGHT_CAP:300, TEAM_CAP:100,      // 夜市每天最多領的金幣、每人每天最多貢獻給縣市的分數
  FAV:3,                            // 鎮店之寶張數
  FEAT_RATE:.2,                     // 本週主打縣市：每張卡有這個機率來自主打縣市
  XP_CAP:600, LV_MAX:50, LV_COINS:100, // 店面經驗每天上限、最高等級、升級獎金
  QUIZ_N:10, QUIZ_COINS:15, QUIZ_ALL:50, QUIZ_SEC:15, // 看圖猜台灣：每天題數、每題金幣、全對加碼、每題秒數
  JOB_CAP:300, BOSS_TRY:3, BOSS_ROUNDS:6, BOSS_COINS:50, // 打工每天最多金幣、魔王每天次數、每次回合數、每關獎金
  HAND:5, HP_MUL:6, ROUND_SEC:30, WAIT_SEC:45 // 手牌張數、血量倍率、每回合思考秒數、對手斷線判定秒數
};
const TIERS=[
  {k:'白卡',c:'白',mul:1,  rate:50},
  {k:'藍卡',c:'藍',mul:1.4,rate:25},
  {k:'紅卡',c:'紅',mul:1.9,rate:13},
  {k:'紫卡',c:'紫',mul:2.6,rate:7},
  {k:'銀卡',c:'銀',mul:3.5,rate:3.2},
  {k:'金卡',c:'金',mul:4.7,rate:1.4},
  {k:'鑽石卡',c:'鑽',mul:6.3,rate:.4}
];
const BEATS={金:'木',木:'土',土:'水',水:'火',火:'金'};
const STANCE=[{k:'強攻',d:'攻擊最高，但門戶大開'},{k:'防守',d:'擋下傷害，並反擊強攻'},{k:'奇襲',d:'無視防守，怕被強攻'}];
/* 卡片代碼：卡號×7＋等級，升星的卡再加上 星數×70000 */
const SG=70000;
const key=(id,t,g=0)=>g*SG+id*7+t, idOf=k=>Math.floor(k%SG/7), tierOf=k=>k%SG%7, starOf=k=>Math.floor(k/SG), plain=k=>k%SG;
const BASE=5000; // 常態卡池張數，之後的是節慶卡
let ROWS=null;
const rows=()=>ROWS||(ROWS=root.CARD_ROWS);
function stat(k){const r=rows()[idOf(k)],g=starOf(k),m=TIERS[tierOf(k)].mul*(1+CFG.STAR*g);return{atk:Math.round(r[5]*m/10)*10,def:Math.round(r[6]*m/10)*10,el:r[4],name:r[0],cat:r[1],ct:r[7]||'',id:idOf(k),tier:tierOf(k),star:g,k}}
const total=k=>{const x=stat(k);return x.atk+x.def};
const power=ks=>ks.length?Math.round(ks.reduce((s,k)=>s+total(k),0)/ks.length):0; // 卡堆平均戰力
/* 戰力：平均戰力佔 85%，鎮店之寶佔 15%。配對和血量都看這個，所以寶卡強的人，雙方血量也會變高 */
const might=(ks,fav)=>ks.length?Math.round(power(ks)*.85+power(fav&&fav.length?fav:topFav(ks))*.15):0;
const elem=(a,b)=>BEATS[a]===b?1.5:BEATS[b]===a?.75:1;
const hpFor=(p0,p1)=>Math.max(100,Math.round((p0+p1)/4*CFG.HP_MUL/100)*100); // 雙方血量相同，由兩人的平均戰力決定
/* ---- 卡片技能：看類別 ---- */
const SKILL={
  小吃:{n:'吃飽',d:'出牌後回復血量，等於這張卡防禦力的 15%'},
  茶飲:{n:'提神',d:'下一張卡的攻擊力 +20%'},
  特產:{n:'產地直送',d:'攻擊力 +8%'},
  物品:{n:'順手',d:'攻擊力 +3%，被對手的屬性剋制時，攻擊力不會變低'},
  景點:{n:'美景',d:'受到的傷害 −10%'},
  古蹟:{n:'百年不倒',d:'防禦力 +18%'},
  山岳:{n:'靠山',d:'防禦力 +15%，防守時把受到傷害的 80% 還給對手'},
  生態:{n:'禁止打擾',d:'讓對手這張卡的技能失效，防禦力 +10%'},
  鄉鎮:{n:'鄉親',d:'攻擊力 +4%，同鄉連線的加成變成 2 倍'},
  民俗:{n:'有拜有保佑',d:'血量剩一半以下時，攻擊力 +20%'},
  事件:{n:'上頭條',d:'奇襲時，攻擊力 +35%'},
  迷因:{n:'暴走',d:'攻擊力隨機變成 0.6 到 1.6 倍'},
  節慶:{n:'過節',d:'攻擊力 +5%，並回復血量，等於防禦力的 5%'}
};
const MOD=()=>({atk:1,def:1,take:1,el:{},cat:{},st:[1,1,1],sk:1,ch:1,regen:0,leech:0,first:0});
function hit(a,sa,b,sb,o={}){ // a 對 b 造成的傷害
  const am=sa===0?1.3:sa===1?(sb===0?1.1:.6):.9;
  const dm=sb===0?.6:sb===1?(sa===2?0:1.4):.4,e=elem(a.el,b.el);
  return Math.round(Math.max(a.atk*.08,a.atk*am*(o.noWeak?Math.max(1,e):e)*(o.atk||1)-b.def*dm*(o.def||1))*(o.take||1)/10)*10;
}
/* 迷因卡的亂數由雙方的卡和回合數算出來，所以兩邊玩家看到的結果一樣 */
const meme=(a,b,r)=>.6+((a%99991)*7919+(b%99991)*6101+r*3571)%1009/1009;
function side(st,i,x,sx,y){ // 這一邊這回合的加成
  const m=st.mods[i],c=x.cat,p=m.sk,on=!st.nosk&&(y.cat!=='生態'||c==='生態');
  const o={atk:m.atk*(m.el[x.el]||1)*(m.cat[c]||1)*m.st[sx]*(1+st.buff[i])*(st.round?1:1+m.first),def:m.def,take:m.take,heal:0,thorn:0,next:0,noWeak:false,chain:0,skill:'',mute:!on&&c!=='生態'};
  if(x.ct&&x.ct===st.last[i]){o.chain=CFG.CHAIN*m.ch*(c==='鄉鎮'&&on?1+p:1);o.atk*=1+o.chain}
  if(on){let hitIt=true;
    if(c==='小吃')o.heal=x.def*.15*p;else if(c==='茶飲')o.next=.2*p;else if(c==='特產')o.atk*=1+.08*p;
    else if(c==='物品'){o.noWeak=true;o.atk*=1+.03*p;hitIt=elem(x.el,y.el)<1}else if(c==='景點')o.take*=Math.max(.3,1-.1*p);else if(c==='古蹟')o.def*=1+.18*p;
    else if(c==='山岳'){o.def*=1+.15*p;hitIt=sx===1;if(hitIt)o.thorn=.8*p}else if(c==='生態'){o.def*=1+.1*p;hitIt=y.cat!=='生態'}else if(c==='鄉鎮'){o.atk*=1+.04*p;hitIt=o.chain>0}
    else if(c==='民俗'){hitIt=st.hp[i]<=st.max[i]/2;if(hitIt)o.atk*=1+.2*p}else if(c==='事件'){hitIt=sx===2;if(hitIt)o.atk*=1+.35*p}
    else if(c==='迷因')o.atk*=meme(x.k,y.k,st.round);else if(c==='節慶'){o.atk*=1+.05*p;o.heal=x.def*.05*p}
    if(hitIt)o.skill=SKILL[c].n}
  return o;
}
const els=ks=>ks.map(k=>rows()[idOf(k)][4]).join('');
/* 卡堆：洗牌後發 5 張，打一張補一張，用過的不會再出現 */
function makePile(keys,fav=[]){
  const top=new Map();for(const k of keys){const p=plain(k);if(!top.has(p)||top.get(p)<k)top.set(p,k)} // 同一張卡只算一張，取星數最高的
  const a=[...top.values()];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  const f=fav.map(k=>top.get(plain(k))).filter(k=>k!==undefined); // 鎮店之寶：保證一張在開局手牌
  if(f.length&&!a.slice(0,CFG.HAND).some(k=>f.includes(k))){const i=a.indexOf(f[Math.floor(rnd()*f.length)]),j=Math.floor(rnd()*Math.min(CFG.HAND,a.length));[a[i],a[j]]=[a[j],a[i]]}
  const hand=a.splice(0,CFG.HAND);
  return{hand,left:()=>a.length,els:()=>els(hand),
    play(k){const i=hand.indexOf(k);if(i<0)throw Error('手上沒有這張卡');const n=a.pop();if(n===undefined)hand.splice(i,1);else hand[i]=n;return n===undefined?-1:i}};
}
/* o：max 血量上限、mods 兩邊的加成、burn 每回合雙方失血比例、limit 回合上限、nosk 技能失效 */
/* 沒有自己選，就用戰力最高的幾張當鎮店之寶 */
const topFav=keys=>[...keys].sort((a,b)=>total(b)-total(a)).slice(0,CFG.FAV);
const newState=(hp,e1,o={})=>({hp:[].concat(hp,hp).slice(0,2),max:o.max?[...o.max]:[].concat(hp,hp).slice(0,2),round:0,over:false,win:null,used:new Set(),opEls:e1,last:['',''],buff:[0,0],mods:o.mods||[MOD(),MOD()],burn:o.burn||0,limit:o.limit||0,nosk:!!o.nosk});
/* 對手出的牌合不合理：真的有這張、沒用過、屬性在上回合公布的手牌裡 */
const legal=(st,m)=>!!m&&Number.isInteger(m.k)&&m.k>=0&&idOf(m.k)<rows().length&&starOf(m.k)<=CFG.STAR_MAX&&[0,1,2].includes(m.s)&&!st.used.has(m.k)&&st.opEls.includes(rows()[idOf(m.k)][4]);
function step(st,m0,m1){ // m = {k:卡片, s:戰術, h:補牌後手牌的屬性}
  const x=stat(m0.k),y=stat(m1.k),A=side(st,0,x,m0.s,y),B=side(st,1,y,m1.s,x),r10=v=>Math.round(v/10)*10;
  let d1=hit(x,m0.s,y,m1.s,{atk:A.atk,def:B.def,take:B.take,noWeak:A.noWeak}),d0=hit(y,m1.s,x,m0.s,{atk:B.atk,def:A.def,take:A.take,noWeak:B.noWeak});
  const t1=r10(d0*A.thorn),t0=r10(d1*B.thorn);d1+=t1;d0+=t0;
  const fire=[0,1].map(i=>r10(st.max[i]*st.burn)),got=[r10(A.heal+d1*st.mods[0].leech+st.max[0]*st.mods[0].regen),r10(B.heal+d0*st.mods[1].leech+st.max[1]*st.mods[1].regen)];
  st.used.add(m1.k);st.opEls=m1.h;[d0,d1].forEach((d,i)=>{st.hp[i]-=d+fire[i];if(st.hp[i]>0){const v=Math.min(st.max[i],st.hp[i]+got[i]);got[i]=v-st.hp[i];st.hp[i]=v}else got[i]=0});
  st.round++;st.last=[x.ct,y.ct];st.buff=[A.next,B.next];
  const ev={a:m0,b:m1,x,y,d0,d1,h0:got[0],h1:got[1],A,B,fire,e0:A.noWeak?Math.max(1,elem(x.el,y.el)):elem(x.el,y.el),e1:B.noWeak?Math.max(1,elem(y.el,x.el)):elem(y.el,x.el)},[a,b]=st.hp;
  if(a<=0||b<=0){st.over=true;st.win=a===b?-1:a>b?0:1}
  else if(!m0.h||!m1.h){st.over=true;st.dry=true;st.win=!m0.h&&!m1.h?(a===b?-1:a>b?0:1):m0.h?0:1} // 卡全部打完還沒分勝負
  else if(st.limit&&st.round>=st.limit){st.over=true;st.late=true;st.win=1}
  return ev;
}
function rnd(){const u=new Uint32Array(1);(root.crypto||globalThis.crypto).getRandomValues(u);return u[0]/4294967296}
const pick=a=>a[Math.floor(rnd()*a.length)];
const rollTier=()=>{let x=rnd()*100,t=0;for(;t<TIERS.length-1;t++){x-=TIERS[t].rate;if(x<0)break}return t};
function pull(n=CFG.PULL_SIZE,pity=0,ev=null,home=null){ // 回傳卡片與新的保底計數。ev 節慶卡、home 本週主打縣市的卡
  const cards=[];for(let i=0;i<n;i++){let t=rollTier();if(++pity>=CFG.PITY&&t<5)t=5;if(t>=5)pity=0;cards.push(key(ev&&rnd()<CFG.EVENT_RATE?pick(ev.ids):home&&rnd()<CFG.FEAT_RATE?pick(home):Math.floor(rnd()*BASE),t))}
  return{cards,pity};
}
/* 電腦出牌：看得到對方手牌屬性，看不到是哪張。lv 是認真程度（0 到 1），認真時會參考玩家常用的戰術 */
function aiMove(hand,his,hp,lv=0,seen=[0,0,0],last=''){
  const avg=power(hand)/2,n=his.length||1;let best=hand[0],bv=-1e9;
  if(rnd()<lv){const t=seen[0]+seen[1]+seen[2]+3,w=seen.map(v=>(v+1)/t);let bs=0;
    for(const k of hand){const x=stat(k),c=last&&x.ct===last?1+CFG.CHAIN:1;for(let s=0;s<3;s++){let v=0;for(const e of his)for(let q=0;q<3;q++){const y={atk:avg,def:avg,el:e};v+=w[q]*(hit(x,s,y,q,{atk:c})-hit(y,q,x,s))}v=v/n/hp+rnd()*.03;if(v>bv){bv=v;best=k;bs=s}}}
    return{k:best,s:bs}}
  for(const k of hand){const x=stat(k);let v=0;for(const e of his){const y={atk:avg,def:avg,el:e};v+=hit(x,0,y,0)-hit(y,0,x,0)}v=v/n/hp+rnd()*.1;if(v>bv){bv=v;best=k}}
  const r=rnd();return{k:best,s:r<.42?0:r<.7?1:2};
}
/* 電腦的卡堆：等級和星數分布跟玩家一樣，卡片隨機 */
const foeOf=keys=>keys.map(k=>key(Math.floor(rnd()*BASE),tierOf(k),starOf(k)));
/* o：kind、nick、opp 對手名字、keys、fav、foe 對手的卡、hp [我, 對手]、rule 給 newState 的規則、lv 電腦認真程度 */
function aiSession(o){
  const pile=makePile(o.keys,o.fav),foe=o.foe||foeOf(o.keys),ai=makePile(foe,topFav(foe)),h=hpFor(might(o.keys,o.fav),might(foe)),hp=o.hp||[h,h],seen=[0,0,0];let last='';
  return{kind:o.kind,ai:true,nicks:[o.nick,o.opp],titles:['',o.title||''],pile,hp,rule:o.rule||{},opEls:ai.els(),
    async exchange(r,mv,prev){const m=aiMove(ai.hand,prev,hp[0],o.lv||0,seen,last);seen[mv.s]++;last=stat(m.k).ct;await new Promise(z=>setTimeout(z,(o.lag||(()=>350+rnd()*700))()));ai.play(m.k);return{...m,h:ai.els()}},finish:o.finish||(async()=>({coins:0}))};
}
/* ---- 日期（一律用台灣時間） ---- */
const DAY=86400000,TW=8*3600000;
const dayNo=t=>Math.floor((t+TW)/DAY), weekNo=t=>Math.floor((dayNo(t)+3)/7); // 週一換週
const weekEnd=t=>((weekNo(t)+1)*7-3)*DAY-TW, iso=d=>new Date(d*DAY).toISOString().slice(0,10);
const setOf=id=>root.CARD_SETS.find(s=>s.id===id);
function eventNow(t){const d=iso(dayNo(t)),e=root.EVENTS.find(e=>e[1]<=d&&d<=e[2]);if(!e)return null;const s=root.CARD_SETS.find(s=>s.ev===e[0]);return{...s,from:e[1],to:e[2],left:Math.round((Date.parse(e[2])-Date.parse(d))/DAY)+1}}
function nextEvent(t){const d=iso(dayNo(t)),e=root.EVENTS.find(e=>e[1]>d);return e&&{...root.CARD_SETS.find(s=>s.ev===e[0]),from:e[1],to:e[2]}}
/* ---- 每日任務 ---- */
const QP=[...'金木水火土'].map(e=>({k:'el'+e,n:5,t:`打出 5 張${e}屬性卡`})).concat([{k:'s0',n:6,t:'用強攻出牌 6 次'},{k:'s1',n:5,t:'用防守出牌 5 次'},{k:'s2',n:5,t:'用奇襲出牌 5 次'},{k:'ctr',n:4,t:'用剋制屬性攻擊 4 次'},{k:'read',n:4,t:'戰術剋制對手 4 次'},{k:'play',n:3,t:'打完 3 場對戰'},{k:'fuse',n:1,t:'合成 1 次卡片'},{k:'c景點',n:4,t:'打出 4 張景點卡'},{k:'c特產',n:3,t:'打出 3 張特產卡'},{k:'ch',n:3,t:'觸發同鄉連線 3 次'},{k:'nm',n:4,t:'夜市不歸路打贏 4 攤'},{k:'qz',n:5,t:'看圖猜台灣答對 5 題'},{k:'bs',n:2,t:'挑戰全台魔王 2 次'},{k:'jb',n:2,t:'完成 2 次打工'}]);
const QCOIN={w:300,a:200,b:200,z:300};
function quests(day){const a=(day*7+3)%QP.length;let b=(day*11+8)%QP.length;if(b===a)b=(b+1)%QP.length;return[{id:'w',k:'win',n:1,t:'配對對戰拿下首勝'},{id:'a',...QP[a]},{id:'b',...QP[b]}]}
const blankDay=day=>({day,p:{},c:[],bot:0});
const EXTRA={fav:[],sg:{day:0,n:0},tr:{},nb:0,tw:{week:0,ct:-1,pts:0},xp:0,lvc:1,bk:0,qb:0,jb:{},bw:{week:0,d:0,c:0}}; // 後來加的欄位；舊存檔沒有，讀取時補上
const full=x=>x&&({...JSON.parse(JSON.stringify(EXTRA)),...x});
const today=(u,t)=>u.d&&u.d.day===dayNo(t)?u.d:blankDay(dayNo(t));
function questList(u,t){const d=today(u,t),q=quests(d.day).map(x=>{const v=Math.min(x.n,d.p[x.k]||0);return{...x,v,ok:v>=x.n,done:d.c.includes(x.id),coins:QCOIN[x.id]}});const v=q.filter(x=>x.done).length;q.push({id:'z',t:'三個任務都領完',n:3,v,ok:v>=3,done:d.c.includes('z'),coins:QCOIN.z});return q}
/* 一場對戰累積的任務進度 */
function tally(p,ev){const add=k=>p[k]=(p[k]||0)+1,r=rows()[ev.x.id],w=(a,b)=>(a===0&&b===2)||(a===1&&b===0)||(a===2&&b===1);add('el'+r[4]);add('c'+r[1]);add('s'+ev.a.s);if(ev.e0>1)add('ctr');if(ev.A.chain)add('ch');if(w(ev.a.s,ev.b.s))add('read');return p}
/* ---- 每週排位 ---- */
const RANKS=[[0,'路邊攤',0],[100,'小吃店',100],[250,'熱炒店',200],[450,'大排檔',300],[700,'夜市頭家',500],[1000,'夜市之王',1000]];
const rankOf=p=>{let i=0;RANKS.forEach((r,j)=>{if(p>=r[0])i=j});return{i,name:RANKS[i][1],coins:RANKS[i][2],next:RANKS[i+1]||null}};
/* ---- 主題圖鑑 ---- */
const STAGE=[100,200,500];
const stageNeed=(s,i)=>Math.ceil(s.ids.length*(i+1)/3);
function setInfo(u,own,s){const have=s.ids.filter(i=>own.has(i)).length,got=(u.st&&u.st[s.id])||0,can=got<3&&have>=stageNeed(s,got);return{s,have,all:s.ids.length,got,can,coins:STAGE[got]||0}}
const ownIds=bag=>new Set(Object.keys(bag).map(k=>idOf(+k)));
/* ---- 每日簽到：看累計天數，漏簽不歸零。22 站環島一圈，一圈比一圈多 ---- */
const SIGN={lap:22,coins:n=>100+20*((n-1)%22)+100*Math.min(5,Math.floor((n-1)/22)),free:n=>[7,14,0].includes(n%22)?10:0};
/* 環島順序：從基隆出發，順時針繞一圈，最後跳島 */
const ROUTE=[2,0,1,3,5,4,6,7,8,9,10,11,12,13,14,15,18,17,16,19,20,21];
const countyOf=i=>root.CARD_SETS[i].n;
/* ---- 環島闖關 ---- */
const el=(e,v)=>({t:`${e}屬性的攻擊力 +${v}%`,f:o=>o.mods.forEach(m=>m.el[e]=1+v/100)}),stc=(i,v)=>({t:`${STANCE[i].k}的攻擊力 +${v}%`,f:o=>o.mods.forEach(m=>m.st[i]=1+v/100)}),
  cat=(c,v)=>({t:`${c}卡的攻擊力 +${v}%`,f:o=>o.mods.forEach(m=>m.cat[c]=1+v/100)}),burn=v=>({t:`每回合雙方各失去 ${v}% 血量`,f:o=>o.burn=v/100}),chx=v=>({t:`同鄉連線的加成變成 ${v} 倍`,f:o=>o.mods.forEach(m=>m.ch=v)}),
  regen=v=>({t:`關主每回合回復 ${v}% 血量`,f:o=>o.mods[1].regen=v/100}),bhp=v=>({t:`關主的血量 +${v}%`,f:o=>o.boss=1+v/100}),batk=v=>({t:`關主的攻擊力 +${v}%`,f:o=>o.mods[1].atk=1+v/100}),bdef=v=>({t:`關主的防禦力 +${v}%`,f:o=>o.mods[1].def=1+v/100}),
  limit=v=>({t:`${v} 回合內沒打倒關主就算輸`,f:o=>o.limit=v}),nosk={t:'雙方的卡片技能都失效',f:o=>o.nosk=true},read={t:'關主會摸清你常用的戰術',f:o=>o.lv=1},skx=v=>({t:`雙方的技能效果變成 ${v} 倍`,f:o=>o.mods.forEach(m=>m.sk=v)});
const STAGES=[['雨傘大隊長',[el('水',30)]],['捷運站長',[stc(2,20)]],['天燈師傅',[el('火',30)]],['埤塘守門員',[bdef(25)]],['擂茶阿婆',[regen(3)]],['九降風先生',[stc(2,35)]],['草莓園主',[cat('特產',40)]],['糕餅掌櫃',[bhp(25)]],['肉圓老闆娘',[cat('小吃',50),skx(2)]],['茶山達人',[cat('茶飲',50),el('木',25)]],['布袋戲班主',[nosk]],
  ['火雞肉飯頭手',[limit(8)]],['阿里山站長',[bdef(20)]],['府城總舖師',[cat('古蹟',35),regen(3)]],['港都船長',[el('水',40),batk(10)]],['黑鮪魚漁夫',[stc(0,30),burn(4)]],['熱氣球駕駛',[el('火',40),limit(8)]],['太魯閣嚮導',[cat('山岳',50),bdef(30)]],['三星蔥農',[chx(2)]],['仙人掌冰頭家',[burn(6)]],['坑道守衛',[bhp(40),nosk]],['風獅爺',[read,batk(20),bhp(20)]]]
  .map((x,i)=>({i,ct:ROUTE[i],boss:x[0],rules:x[1]}));
[STAGES[20].ct,STAGES[21].ct]=[21,20]; // 最後一關是金門的風獅爺
/* 收藏加成：收集越多種卡，闖關和夜市的血量越高 */
const collect=keys=>Math.min(.5,Math.floor(new Set(keys.map(idOf)).size/100)*.02);
function stageSession(i,o){
  const g=STAGES[i],c=countyOf(g.ct),lv=.25+i*.17,r={mods:[MOD(),MOD()],boss:1,lv:.25+i*.03};g.rules.forEach(x=>x.f(r));
  const home=[];rows().forEach((x,j)=>{if(x[7]===c&&j<BASE)home.push(j)});const foe=[];
  for(let n=0;n<22;n++){const id=n<11?home[Math.floor(rnd()*home.length)]:Math.floor(rnd()*BASE);foe.push(key(id,Math.min(6,Math.floor(lv)+(rnd()<lv%1?1:0))))}
  withLuck(r.mods[0],o.luck);const h=hpFor(might(o.keys,o.fav),might(foe)),hp=[Math.round(h*(1+collect(o.keys))/100)*100,Math.round(h*r.boss/100)*100];
  return aiSession({kind:'stage',opp:g.boss,title:c,foe,hp,rule:{mods:r.mods,burn:r.burn,limit:r.limit,nosk:r.nosk},lv:Math.min(1,r.lv),...o});
}
const stageStars=st=>st.win!==0?0:1+(st.hp[0]>=st.max[0]*.5)+(st.round<=6);
/* ---- 夜市不歸路 ---- */
const BUFFS=[
  {k:'atk',n:'大火快炒',d:'攻擊力 +12%',f:m=>m.atk*=1.12},{k:'def',n:'加厚鐵板',d:'防禦力 +20%',f:m=>m.def*=1.2},{k:'take',n:'帆布雨棚',d:'受到的傷害 −10%',f:m=>m.take*=.9},
  {k:'heal',n:'來碗熱湯',d:'馬上回復 40% 血量',now:R=>R.hp=Math.min(R.max,R.hp+Math.round(R.max*.04)*10)},{k:'max',n:'加大份量',d:'血量上限 +20%，並回復同樣的量',now:R=>{const v=Math.round(R.max*.02)*10;R.max+=v;R.hp+=v}},
  {k:'leech',n:'插上大吸管',d:'造成傷害的 10% 變成回血',f:m=>m.leech+=.1},{k:'regen',n:'免費續杯',d:'每回合回復 3% 血量',f:m=>m.regen+=.03},{k:'first',n:'搶頭香',d:'每攤第一回合攻擊力 +60%',f:m=>m.first+=.6},
  {k:'s0',n:'大聲吆喝',d:'強攻的攻擊力 +25%',f:m=>m.st[0]*=1.25},{k:'s1',n:'穩住攤位',d:'防守的攻擊力 +50%',f:m=>m.st[1]*=1.5},{k:'s2',n:'鑽小巷',d:'奇襲的攻擊力 +30%',f:m=>m.st[2]*=1.3},
  {k:'sk',n:'獨門醬料',d:'卡片技能效果 +50%',f:m=>m.sk+=.5},{k:'ch',n:'老鄉相挺',d:'同鄉連線的加成 +100%',f:m=>m.ch+=1},
  ...[['金','金字招牌'],['木','免洗筷'],['水','冰塊加滿'],['火','炭火全開'],['土','陶鍋慢燉']].map(([e,n])=>({k:'e'+e,n,d:`${e}屬性的攻擊力 +35%`,f:m=>m.el[e]=(m.el[e]||1)*1.35}))
];
const STALLS=['套圈圈阿姨','射氣球少年','臭豆腐伯','撈魚小弟','彈珠台高手','地瓜球姐姐','牛排鐵板哥','木瓜牛奶嬸','香腸骰子王','夜市管委會主委'];
const buffOf=k=>BUFFS.find(b=>b.k===k);
const nightCoins=n=>10+5*n; // 第 n 攤的金幣
function nightStart(keys,fav){const w=might(keys,fav),h=hpFor(w,w),max=Math.round(h*1.2*(1+collect(keys))/100)*100;return{n:1,hp:max,max,base:h,coins:0,b:[]}}
function nightMods(R){const m=MOD();R.b.forEach(k=>{const b=buffOf(k);if(b&&b.f)b.f(m)});return m}
function nightSession(R,o){
  const n=R.n,big=n%5===0,foe=MOD();foe.atk=(.54+.05*n)*1.1**Math.max(0,n-10)*(big?1.1:1);foe.def=.8+.025*n;const h=Math.round(R.base*(.34+.04*n)*1.1**Math.max(0,n-10)*(big?1.25:1)/100)*100;
  return aiSession({kind:'night',opp:STALLS[(n-1)%10],title:`第 ${n} 攤`,hp:[R.hp,h],rule:{max:[R.max,h],mods:[withLuck(nightMods(R),o.luck),foe]},lv:Math.min(.9,.1+n*.05),...o});
}
const nightPick=R=>{const a=BUFFS.filter(b=>b.k!=='heal'||R.hp<R.max*.95),o=[];while(o.length<3){const b=pick(a);if(!o.includes(b))o.push(b)}return o};
/* ---- 每日殘局：全台玩家同一天同一題，對手的牌全部攤開 ---- */
function seeded(n){let a=(n*2654435761)>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function puzzle(day){
  const r=seeded(day),p=a=>a[Math.floor(r()*a.length)],T=2+Math.floor(r()*3),ids=rows().map((_,i)=>i).filter(i=>i<BASE),ct=countyOf(Math.floor(r()*21)),home=ids.filter(i=>rows()[i][7]===ct),me=[],op=[],cats=Object.keys(SKILL).filter(c=>c!=='節慶');
  const add=(a,id)=>{if(!a.some(k=>idOf(k)===id))a.push(key(id,Math.max(0,Math.min(6,T+Math.floor(r()*3)-1))))};
  while(me.length<2)add(me,p(home));while(me.length<5){const c=p(cats);add(me,p(ids.filter(i=>rows()[i][1]===c)))}while(op.length<5){const c=p(cats);add(op,p(ids.filter(i=>rows()[i][1]===c)))}
  for(let i=4;i>0;i--){const j=Math.floor(r()*(i+1));[me[i],me[j]]=[me[j],me[i]]}
  let s=op.map(()=>Math.floor(r()*3));if(new Set(s).size===1)s[2]=(s[2]+1)%3;
  return{day,no:day-20809,me,op,s,hp:Math.max(100,Math.round((power(me)+power(op))/2*2.2/100)*100)};
}
const pzState=q=>newState(q.hp,'');
function pzRun(q,plan){const st=pzState(q),ev=plan.map(([k,s],i)=>{const e=step(st,{k,s,h:'x'},{k:q.op[i],s:q.s[i],h:'x'});e.hp=[...st.hp];return e});return{ev,score:st.hp[0]-st.hp[1]}}
function pzAll(q){ // 29,160 種打法全部算過
  const o=[];let best=null,bs=-1e12;(function go(st,left,path){if(!left.length){const v=st.hp[0]-st.hp[1];o.push(v);if(v>bs){bs=v;best=path}return}
    left.forEach((k,i)=>{for(let s=0;s<3;s++){const t={...st,hp:[...st.hp],used:st.used};step(t,{k,s,h:'x'},{k:q.op[t.round],s:q.s[t.round],h:'x'});go(t,left.filter((_,j)=>j!==i),[...path,[k,s]])}})})(pzState(q),q.me,[]);
  return{all:o.sort((a,b)=>a-b),best,top:bs};
}
const PZ=[[99,'S',300],[90,'A',200],[70,'B',150],[0,'C',100]];
function pzGrade(res,score){const less=res.all.filter(v=>v<score).length,pct=score>=res.top?100:Math.min(99,Math.floor(less/res.all.length*100)),g=PZ.find(x=>pct>=x[0]);return{pct,grade:g[1],coins:g[2]}}
/* ---- 本週主打縣市：每週輪一個，抽卡更容易抽到 ---- */
const homes={};
const homeOf=c=>homes[c]||(homes[c]=rows().map((_,i)=>i).filter(i=>i<BASE&&rows()[i][7]===c));
function featured(t){const w=weekNo(t),ct=ROUTE[(w*5+2)%22],n=countyOf(ct);return{ct,n,ids:homeOf(n),left:Math.max(1,Math.ceil((weekEnd(t)-t)/DAY))}}
/* ---- 店面等級：做什麼都有經驗，一天有上限。等級只給外觀、金幣和免費抽卡，不影響勝負 ---- */
const XP={play:15,win:15,fuse:8,nm:6,qz:4,jb:12,bs:18,sg:30,pz:30,st3:12,dr:10,qd:10};
const xpFor=l=>20*(l*l-1), lvOf=xp=>{let l=1;while(l<CFG.LV_MAX&&xp>=xpFor(l+1))l++;return l}; // 升到第 l 級總共要多少經驗
const lvFree=l=>l%5===0?10:0;
/* 等級到了，店面就多一樣東西 */
const DECO=[[2,'plant1','龜背芋盆栽'],[3,'lantern','紅燈籠'],[4,'mail','紅綠郵筒'],[5,'flowerbox','窗台花箱'],[7,'plant2','青花瓷盆花'],[9,'cat','店貓'],[11,'pennant','三角旗串'],[13,'scooter','小綿羊機車'],[15,'gacha','扭蛋機'],[18,'neon','霓虹燈招牌'],[22,'plaque','金字招牌'],[28,'stars','滿天煙火']];
const kinds=b=>new Set(Object.keys(b).map(k=>idOf(+k))).size;
/* 卡背：外觀收藏 */
const BACKS=[{n:'素瓷',d:'一開始就有',ok:()=>true},{n:'青花海波',d:'店面 3 級',ok:u=>lvOf(u.xp)>=3},{n:'胭脂如意',d:'店面 6 級',ok:u=>lvOf(u.xp)>=6},{n:'翠玉龜甲',d:'店面 10 級',ok:u=>lvOf(u.xp)>=10},{n:'黃釉回紋',d:'店面 14 級',ok:u=>lvOf(u.xp)>=14},{n:'青瓷菱花',d:'店面 20 級',ok:u=>lvOf(u.xp)>=20},
  {n:'紫藤',d:'環島闖關全部過關',ok:u=>Object.keys(u.tr).length>=22},{n:'竹影',d:'累計簽到 22 天',ok:u=>u.sg.n>=22},{n:'花火',d:'夜市不歸路打贏 12 攤',ok:u=>u.nb>=12},{n:'銀絲鐵窗花',d:'看圖猜台灣連對 30 題',ok:u=>u.qb>=30},{n:'泥金牡丹',d:'收集 1,000 種卡',ok:(u,b)=>kinds(b)>=1000},{n:'螺鈿',d:'收集 2,500 種卡',ok:(u,b)=>kinds(b)>=2500}];
/* ---- 今日運勢：同一個人同一天結果固定 ---- */
const LUCK=['大吉','中吉','小吉','吉','末吉'],DO=['抽一次十連','挑戰夜市不歸路','幫愛卡升星','解每日殘局','派卡片去打工','猜十題看圖','找朋友對戰','收集同鄉卡片'],DONT=['連續強攻三次','把重複卡全部合掉','忘記簽到','珍奶喝太快','看到迷因卡就出','半夜還在打魔王','跟對手比防守','忘記領任務'];
const strHash=s=>{let h=2166136261;for(const c of s){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return h>>>0};
function fortune(t,nick){const r=seeded(dayNo(t)*31+strHash(nick)%99991),p=a=>a[Math.floor(r()*a.length)],x=r();return{l:LUCK[x<.22?0:x<.45?1:x<.68?2:x<.88?3:4],el:p([...'金木水火土']),ct:countyOf(Math.floor(r()*22)),yes:p(DO),no:p(DONT),n:1+Math.floor(r()*60)}}
const LUCKY=.1; // 幸運屬性在闖關、夜市、魔王的攻擊力加成
const withLuck=(m,el)=>{if(el)m.el[el]=(m.el[el]||1)*(1+LUCKY);return m};
/* ---- 看圖猜台灣 ---- photo：卡號 → 照片檔名（沒有照片的不出題） */
const QA=new Set(['景點','古蹟']),QC=new Set(['小吃','特產','茶飲','生態','物品','民俗','節慶','山岳']);
const bigram=(a,b)=>{for(let i=0;i<a.length-1;i++)if(b.includes(a.slice(i,i+2)))return true;return false};
function quizPool(photo){const f={},a=[],c=[];rows().forEach((r,i)=>{const p=photo[i];if(!p||f[p])return;f[p]=1;if(QA.has(r[1]))a.push(i);else if(QC.has(r[1]))c.push(i)});return{a,c,photo}}
function quizQ(P,r,hard){ // 一題：{type,id,opts,ans}。type：name 看圖選名字、county 看圖選縣市、pic 看名字選圖
  const p=a=>a[Math.floor(r()*a.length)],x=r(),type=x<.55?'name':x<.75?'county':'pic';
  for(let g=0;g<60;g++){
    const src=type==='county'?P.a:r()<.5?P.a:P.c,id=p(src),R=rows()[id];if(type==='county'&&!R[7])continue;
    if(type==='county'){const o=[R[7]];while(o.length<4){const c=countyOf(Math.floor(r()*22));if(!o.includes(c))o.push(c)}o.sort();return{type,id,opts:o,ans:o.indexOf(R[7])}}
    const o=[id];for(let k=0;k<400&&o.length<4;k++){const j=p(src),Q=rows()[j];if(o.includes(j)||Q[1]!==R[1]||o.some(q=>P.photo[q]===P.photo[j]||bigram(rows()[q][0],Q[0]))||(QA.has(R[1])?(hard?Q[2]!==R[2]&&k<200:Q[2]===R[2])||Q[7]===R[7]:o.some(q=>rows()[q][2]===Q[2])))continue;o.push(j)}
    if(o.length<4)continue;for(let i=3;i>0;i--){const j=Math.floor(r()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return{type,id,opts:o,ans:o.indexOf(id)}}
  return null}
function quizDay(P,day){const r=seeded(day*13+7),o=[],seen=new Set();while(o.length<CFG.QUIZ_N){const q=quizQ(P,r,o.length>=5);if(q&&!seen.has(q.id)){seen.add(q.id);o.push(q)}}return o}
const quizCoins=n=>n*CFG.QUIZ_COINS+(n===CFG.QUIZ_N?CFG.QUIZ_ALL:0);
/* ---- 打工派遣：派 3 張卡去工作，時間到回來領錢 ---- */
const JOBS=[['夜市擺攤',['小吃','茶飲']],['導覽解說',['景點','古蹟']],['產地採收',['特產','生態']],['廟會幫忙',['民俗','節慶','事件']],['登山巡守',['山岳','生態']],['里長助理',['鄉鎮','物品']],['社群小編',['迷因','事件']],['柑仔店補貨',['物品','特產']]].map((x,i)=>({i,n:x[0],c:x[1]}));
const JOB_H={1:12,4:32,8:50},JOB_LV=[1,4,8]; // 時數對應的底薪、三個工位各要幾級
const jobsToday=t=>{const r=seeded(dayNo(t)*17+3),a=[...JOBS];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,4)};
const jobMatch=(j,ks)=>ks.filter(k=>JOBS[j].c.includes(rows()[idOf(k)][1])).length,jobPay=(j,h,ks)=>Math.floor(JOB_H[h]*(1+.2*jobMatch(j,ks)));
const jobLeft=(x,t)=>Math.max(0,x.t+x.h*3600000-t);
/* ---- 全台合力打魔王：每週一隻，所有人的傷害加在一起 ---- */
const BOSS_HP=[20000,52000,103000,185000,316000,525000,860000,1400000,2250000,3600000];
const bossLv=d=>{let i=0;while(i<BOSS_HP.length&&d>=BOSS_HP[i])i++;return i}; // 已經打倒幾關
const BOSSES=[['虎姑婆','半夜敲門，自稱是你姑婆。','火',stc(0,20)],['年獸','怕紅色、怕鞭炮、怕你準時上班。','火',cat('節慶',50)],['魔神仔','專門帶人在山裡繞圈。','金',cat('山岳',40)],['水鬼','找人交班的時候特別客氣。','土',stc(2,20)],['蛇郎君','嫁過去才知道他是蛇。','金',chx(2)],['人面魚','問你：魚肉好吃嗎？','土',cat('小吃',40)],['颱風眼','安靜十分鐘，接著全部重來。','土',burn(3)],['塞車龍','連假第一天就在國道等你。','水',skx(2)]].map((x,i)=>({i,n:x[0],d:x[1],weak:x[2],rule:x[3]}));
const bossNow=t=>BOSSES[(weekNo(t)+3)%BOSSES.length];
function bossSession(t,o){
  const g=bossNow(t),foe=foeOf(o.keys),w=might(o.keys,o.fav),h=hpFor(w,w),r={mods:[withLuck(MOD(),o.luck),MOD()],boss:1};g.rule.f(r);
  const m=r.mods[0];m.el[g.weak]=(m.el[g.weak]||1)*1.5;r.mods[1].atk*=.85;
  return aiSession({kind:'boss',opp:g.n,title:'全台魔王',foe,hp:[Math.round(h*(1+collect(o.keys))/100)*100,9999990],rule:{mods:r.mods,burn:0,limit:CFG.BOSS_ROUNDS},lv:.35,...o});
}
/* ---- 縣市對抗賽：每種活動貢獻的分數 ---- */
const TEAM={win:10,lose:3,bot:5,stage:5,night:2,sign:5,puzzle:5,prize:[500,300,200],min:50};
/* ---- 升星：放進去的卡換成材料點數，同名卡算 5 倍 ---- */
const MAT=[1,2,4,8,16,32,64],matOf=(k,to)=>MAT[tierOf(k)]*(1+starOf(k))*(idOf(k)===idOf(to)?5:1),starNeed=k=>MAT[tierOf(k)]*(starOf(k)+2);
function starUp(bag,k,ks){
  const b={...bag};if(!b[k])throw Error('有卡片已經不在背包裡');if(starOf(k)>=CFG.STAR_MAX)throw Error('已經是最高星數');
  const cut=x=>{if(!b[x])throw Error('有卡片已經不在背包裡');if(--b[x]===0)delete b[x]};cut(k);let v=0;for(const x of ks){cut(x);v+=matOf(x,k)}
  if(v<starNeed(k))throw Error('材料還不夠');const got=k+SG;b[got]=(b[got]||0)+1;if(Object.keys(b).length<9)throw Error('卡片太少了，合成後會不夠上場，先多抽一些');return{bag:b,got};
}
/* 目前生效的鎮店之寶：換成手上星數最高的版本，沒選就自動挑 */
const favOf=(u,b)=>{const a=(u.fav||[]).map(k=>bestOf(b,idOf(k),tierOf(k))).filter(Boolean).map(x=>x.k);return a.length?a:topFav(Object.keys(b).map(Number))};
/* 某張卡某個等級，手上星數最高的那一張，以及總共幾張 */
const bestOf=(b,id,t)=>{let k=0,n=0;for(let g=0;g<=CFG.STAR_MAX;g++){const c=b[key(id,t,g)];if(c){k=key(id,t,g);n+=c}}return n?{k,n}:null};
/* ---- 存檔異動：輸入目前存檔，回傳要改的欄位。兩種後端共用，安全規則驗的也是這些 ---- */
const FRESH={coins:0,tea:CFG.TEA_MAX,teaHour:0,free:CFG.FREE_PULLS,pulls:0,pity:0,wins:0,losses:0,draws:0,d:{day:0,p:{},c:[],bot:0},rk:{week:0,pts:0},st:{},stl:'',ti:'',lastMatch:'',settled:''};
const ACT={
  draw(u,t){const p={pulls:u.pulls+CFG.PULL_SIZE};if(u.free>=CFG.PULL_SIZE)p.free=u.free-CFG.PULL_SIZE;else if(u.coins>=CFG.PULL_PRICE)p.coins=u.coins-CFG.PULL_PRICE;else throw Error('金幣不夠，去對戰或解任務賺一點吧');
    const g=pull(CFG.PULL_SIZE,u.pity,eventNow(t),featured(t).ids);p.pity=g.pity;return{p,out:g.cards}},
  tea(u,t){const tea=teaNow(u,t);if(tea<CFG.TEA_COST)throw Error('珍奶不夠了，整點會補滿 100 杯');return{p:{tea:tea-CFG.TEA_COST,teaHour:hour(t)}}},
  /* 任務進度，同時換算店面經驗（一天最多 XP_CAP） */
  progress(u,t,add){const d=today(u,t),p={...d.p};let v=0;for(const k in add){p[k]=(p[k]||0)+add[k];v+=(XP[k]||0)*add[k]}
    const got=Math.max(0,Math.min(v,CFG.XP_CAP-(d.xp||0))),q={d:{...d,p}};if(got){q.d.xp=(d.xp||0)+got;q.xp=u.xp+got}return{p:q,out:got}},
  level(u){const l=u.lvc+1;if(l>CFG.LV_MAX||u.xp<xpFor(l))throw Error('等級還沒到');const f=lvFree(l),p={lvc:l,coins:u.coins+CFG.LV_COINS};if(f)p.free=u.free+f;return{p,out:{lv:l,coins:CFG.LV_COINS,free:f}}},
  back(u,i){return{p:{bk:i}}},
  quiz(u,t,n){const d=today(u,t);if(d.qz)throw Error('今天的看圖猜台灣已經玩過了');const c=quizCoins(n);return{p:{d:{...d,qz:n+1},coins:u.coins+c},out:c}},
  quizBest(u,n){return n>u.qb?{p:{qb:n},out:true}:{p:{},out:false}},
  jobStart(u,t,s,j,h,ks){if(u.jb[s])throw Error('這個工位還在忙');return{p:{jb:{...u.jb,[s]:{j,h,t:Math.floor(t),r:jobPay(j,h,ks),k:ks}},jbl:String(s)}}},
  jobEnd(u,t,s){const x=u.jb[s];if(!x)throw Error('這個工位是空的');if(jobLeft(x,t)>0)throw Error('還沒下班');const d=today(u,t),v=d.jc||0,c=Math.max(0,Math.min(x.r,CFG.JOB_CAP-v)),jb={...u.jb};delete jb[s];const p={jb,jbl:String(s)};if(c){p.d={...d,jc:v+c};p.coins=u.coins+c}return{p,out:c}},
  jobStop(u,s){const jb={...u.jb};delete jb[s];return{p:{jb,jbl:String(s)}}},
  boss(u,t,dmg){const d=today(u,t),w=weekNo(t),o=u.bw.week===w?u.bw:{d:0,c:0},n=d.bs||0;if(n>=CFG.BOSS_TRY)throw Error('今天的魔王挑戰次數用完了，明天再來');const v=Math.max(10,Math.min(60000,Math.round(dmg)));return{p:{d:{...d,bs:n+1},bw:{week:w,d:o.d+v,c:o.c}},out:v}},
  bossClaim(u,t,total){const w=weekNo(t);if(u.bw.week!==w||!u.bw.d)throw Error('要先打過這週的魔王才能領');if(u.bw.c>=bossLv(total))throw Error('這一關還沒打倒');return{p:{bw:{...u.bw,c:u.bw.c+1},coins:u.coins+CFG.BOSS_COINS},out:CFG.BOSS_COINS}},
  quest(u,t,id){const q=questList(u,t).find(x=>x.id===id);if(!q||q.done||!q.ok)throw Error('這個任務還不能領');const d=today(u,t);return{p:{d:{...d,c:[...d.c,id]},coins:u.coins+q.coins},out:q.coins}},
  bot(u,t){const d=today(u,t);if(d.bot>=CFG.BOT_MAX)return{p:{},out:0};return{p:{d:{...d,bot:d.bot+1},coins:u.coins+CFG.BOT_COINS},out:CFG.BOT_COINS}},
  week(u,t){const w=weekNo(t);if(u.rk.week===w)return{p:{}};const r=rankOf(u.rk.pts);return{p:{rk:{week:w,pts:0},coins:u.coins+r.coins},out:u.rk.pts?{...r,pts:u.rk.pts}:null}},
  settle(u,win,friend){const p={settled:u.lastMatch};if(friend)return{p,out:0};if(win===0){p.coins=u.coins+CFG.WIN_COINS;p.wins=u.wins+1;p.rk={...u.rk,pts:u.rk.pts+CFG.RANK_WIN}}else if(win===1){p.losses=u.losses+1;p.rk={...u.rk,pts:Math.max(0,u.rk.pts-CFG.RANK_LOSE)}}else p.draws=u.draws+1;return{p,out:win===0?CFG.WIN_COINS:0}},
  set(u,bag,id){const s=setOf(id),i=s&&setInfo(u,ownIds(bag),s);if(!i||!i.can)throw Error('還沒收集到這個階段');return{p:{st:{...u.st,[id]:i.got+1},stl:id,coins:u.coins+i.coins},out:{coins:i.coins,full:i.got===2,title:s.t}}},
  sign(u,t){const day=dayNo(t);if(u.sg.day===day)throw Error('今天已經簽到了');const n=u.sg.n+1,c=SIGN.coins(n),f=SIGN.free(n),p={sg:{day,n},coins:u.coins+c};if(f)p.free=u.free+f;return{p,out:{n,coins:c,free:f}}},
  stage(u,i,star){const o=u.tr[i]||0;if(star<=o)return{p:{},out:0};return{p:{tr:{...u.tr,[i]:star},trl:String(i),coins:u.coins+100*(star-o)},out:100*(star-o)}},
  night(u,t,won,coins){const d=today(u,t),v=d.nm||0,c=Math.min(coins,CFG.NIGHT_CAP-v),p={};if(c>0){p.d={...d,nm:v+c};p.coins=u.coins+c}if(won>u.nb)p.nb=won;return{p,out:Math.max(0,c)}},
  puzzle(u,t,coins){const d=today(u,t);if(d.dz)throw Error('今天的殘局已經解過了');return{p:{d:{...d,dz:coins},coins:u.coins+coins},out:coins}},
  fav(u,ks){return{p:{fav:ks.slice(0,CFG.FAV)}}},
  /* 縣市：這週還沒貢獻分數才能換；換週先結算上週 */
  teamPick(u,t,ct){const w=weekNo(t);if(u.tw.week===w&&u.tw.pts>0)throw Error('這週已經幫縣市加過分，下週一才能換');return{p:{tw:{week:w,ct,pts:0}}}},
  teamWeek(u,t,rank){const w=weekNo(t),c=u.tw.pts>=TEAM.min&&TEAM.prize[rank]||0,p={tw:{week:w,ct:u.tw.ct,pts:0}};if(c)p.coins=u.coins+c;return{p,out:c}},
  team(u,t,n){const w=weekNo(t),d=today(u,t),v=d.tp||0,c=Math.min(n,CFG.TEAM_CAP-v);if(u.tw.ct<0||u.tw.week!==w||c<=0)return{p:{},out:0};return{p:{d:{...d,tp:v+c},tw:{...u.tw,pts:u.tw.pts+c}},out:c}},
  title(u,id){if(id&&!(XT[id]?XT[id].ok(u):u.st[id]===3))throw Error('要先集滿這個主題');return{p:{ti:id}}}
};
const XT={x1:{t:'環島冠軍',d:'環島闖關全部過關',ok:u=>Object.keys(u.tr).length>=22},x2:{t:'夜市傳說',d:'夜市不歸路打贏 12 攤',ok:u=>u.nb>=12},x3:{t:'全勤里長',d:'累計簽到 22 天',ok:u=>u.sg.n>=22},x4:{t:'台灣活地圖',d:'看圖猜台灣連對 20 題',ok:u=>u.qb>=20},x5:{t:'老街傳奇',d:'店面 30 級',ok:u=>u.lvc>=30}};
/* 合成：5 張同等級 → 1 張高一級。可指定主題，優先給還沒有的那一種 */
function fuse(bag,ks,setId,t){
  const T=tierOf(ks[0]);if(ks.length!==CFG.FUSE||ks.some(k=>tierOf(k)!==T))throw Error(`要放 ${CFG.FUSE} 張同等級的卡`);if(T>=6)throw Error('鑽石卡已經是最高級');
  const b={...bag};for(const k of ks){if(!b[k])throw Error('有卡片已經不在背包裡');if(--b[k]===0)delete b[k]}
  if(Object.keys(b).length<9)throw Error('卡片太少了，合成後會不夠上場，先多抽一些');
  let id;if(setId){const s=setOf(setId),ev=eventNow(t);if(!s||(s.ev&&(!ev||ev.id!==s.id)))throw Error('這個主題現在不能指定');const own=ownIds(bag),miss=s.ids.filter(i=>!own.has(i));id=pick(miss.length?miss:s.ids)}else id=Math.floor(rnd()*BASE);
  const got=key(id,T+1);b[got]=(b[got]||0)+1;return{bag:b,got};
}
const titleOf=id=>{if(XT[id])return XT[id].t;const s=id&&setOf(id);return s?s.t:''};
const packBag=b=>Object.entries(b).map(([k,n])=>(+k).toString(36)+(n>1?':'+n.toString(36):'')).join(',');
const unpackBag=s=>{const b={};if(s)for(const p of s.split(',')){const[k,n]=p.split(':');b[parseInt(k,36)]=n?parseInt(n,36):1}return b};
const hour=t=>Math.floor(t/3600000);
const teaNow=(u,t)=>u.teaHour===hour(t)?u.tea:CFG.TEA_MAX;
const cleanNick=s=>s.normalize('NFKC').trim();
const nickErr=s=>!/^[\u3041-\u3096\u30a1-\u30fc\u3105-\u312f\u3400-\u4dbf\u4e00-\u9fff\uac00-\ud7a3\u3005A-Za-z0-9_]+$/.test(s)?'暱稱只能用中文、英文、日文、韓文、數字和底線':s.length<2?'暱稱至少 2 個字':s.length>10?'暱稱最多 10 個字':'';
root.ENG={featured,homeOf,XP,xpFor,lvOf,lvFree,DECO,BACKS,kinds,fortune,LUCKY,quizPool,quizQ,quizDay,quizCoins,JOBS,JOB_H,JOB_LV,jobsToday,jobMatch,jobPay,jobLeft,BOSS_HP,BOSSES,bossLv,bossNow,bossSession,seeded,topFav,might,favOf,SKILL,MOD,starOf,plain,SG,foeOf,EXTRA,full,SIGN,ROUTE,countyOf,STAGES,stageSession,stageStars,collect,BUFFS,buffOf,nightCoins,nightStart,nightMods,nightSession,nightPick,puzzle,pzRun,pzAll,pzGrade,TEAM,MAT,matOf,starNeed,starUp,bestOf,XT,CFG,TIERS,BEATS,STANCE,key,idOf,tierOf,stat,total,power,elem,els,hit,hpFor,makePile,newState,legal,step,pull,aiMove,aiSession,BASE,pick,dayNo,weekNo,weekEnd,iso,setOf,eventNow,nextEvent,questList,quests,tally,RANKS,rankOf,stageNeed,setInfo,ownIds,FRESH,ACT,fuse,titleOf,STAGE,packBag,unpackBag,hour,teaNow,cleanNick,nickErr,rnd};
})(typeof window!=='undefined'?window:globalThis);
