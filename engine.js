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
const key=(id,t)=>id*7+t, idOf=k=>Math.floor(k/7), tierOf=k=>k%7;
const BASE=5000; // 常態卡池張數，之後的是節慶卡
let ROWS=null;
const rows=()=>ROWS||(ROWS=root.CARD_ROWS);
function stat(k){const r=rows()[idOf(k)],m=TIERS[tierOf(k)].mul;return{atk:Math.round(r[5]*m/10)*10,def:Math.round(r[6]*m/10)*10,el:r[4],name:r[0],id:idOf(k),tier:tierOf(k),k}}
const total=k=>{const x=stat(k);return x.atk+x.def};
const power=ks=>ks.length?Math.round(ks.reduce((s,k)=>s+total(k),0)/ks.length):0; // 卡堆平均戰力
const elem=(a,b)=>BEATS[a]===b?1.5:BEATS[b]===a?.75:1;
const hpFor=(p0,p1)=>Math.max(100,Math.round((p0+p1)/4*CFG.HP_MUL/100)*100); // 雙方血量相同，由兩人的平均戰力決定
function hit(a,sa,b,sb){ // a 對 b 造成的傷害
  const am=sa===0?1.3:sa===1?(sb===0?1.1:.6):.9;
  const dm=sb===0?.6:sb===1?(sa===2?0:1.4):.4;
  return Math.round(Math.max(a.atk*.08,a.atk*am*elem(a.el,b.el)-b.def*dm)/10)*10;
}
const els=ks=>ks.map(k=>rows()[idOf(k)][4]).join('');
/* 卡堆：洗牌後發 5 張，打一張補一張，用過的不會再出現 */
function makePile(keys){
  const a=[...new Set(keys)];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  const hand=a.splice(0,CFG.HAND);
  return{hand,left:()=>a.length,els:()=>els(hand),
    play(k){const i=hand.indexOf(k);if(i<0)throw Error('手上沒有這張卡');const n=a.pop();if(n===undefined)hand.splice(i,1);else hand[i]=n;return n===undefined?-1:i}};
}
const newState=(hp,e1)=>({hp:[hp,hp],max:[hp,hp],round:0,over:false,win:null,used:new Set(),opEls:e1});
/* 對手出的牌合不合理：真的有這張、沒用過、屬性在上回合公布的手牌裡 */
const legal=(st,m)=>!!m&&Number.isInteger(m.k)&&m.k>=0&&m.k<rows().length*7&&[0,1,2].includes(m.s)&&!st.used.has(m.k)&&st.opEls.includes(rows()[idOf(m.k)][4]);
function step(st,m0,m1){ // m = {k:卡片, s:戰術, h:補牌後手牌的屬性}
  const x=stat(m0.k),y=stat(m1.k),d1=hit(x,m0.s,y,m1.s),d0=hit(y,m1.s,x,m0.s);
  st.used.add(m1.k);st.opEls=m1.h;st.hp[1]-=d1;st.hp[0]-=d0;st.round++;
  const ev={a:m0,b:m1,x,y,d0,d1,e0:elem(x.el,y.el),e1:elem(y.el,x.el)},[a,b]=st.hp;
  if(a<=0||b<=0){st.over=true;st.win=a===b?-1:a>b?0:1}
  else if(!m0.h||!m1.h){st.over=true;st.dry=true;st.win=!m0.h&&!m1.h?(a===b?-1:a>b?0:1):m0.h?0:1} // 卡全部打完還沒分勝負
  return ev;
}
function rnd(){const u=new Uint32Array(1);(root.crypto||globalThis.crypto).getRandomValues(u);return u[0]/4294967296}
const pick=a=>a[Math.floor(rnd()*a.length)];
const rollTier=()=>{let x=rnd()*100,t=0;for(;t<TIERS.length-1;t++){x-=TIERS[t].rate;if(x<0)break}return t};
function pull(n=CFG.PULL_SIZE,pity=0,ev=null){ // 回傳卡片與新的保底計數
  const cards=[];for(let i=0;i<n;i++){let t=rollTier();if(++pity>=CFG.PITY&&t<5)t=5;if(t>=5)pity=0;cards.push(key(ev&&rnd()<CFG.EVENT_RATE?pick(ev.ids):Math.floor(rnd()*BASE),t))}
  return{cards,pity};
}
function aiMove(hand,his,hp){ // 電腦出牌：看得到對方手牌屬性，看不到是哪張
  const avg=power(hand)/2;let best=hand[0],bv=-1e9;
  for(const k of hand){const x=stat(k);let v=0;for(const e of his){const y={atk:avg,def:avg,el:e};v+=hit(x,0,y,0)-hit(y,0,x,0)}v=v/(his.length||1)/hp+rnd()*.1;if(v>bv){bv=v;best=k}}
  const r=rnd();return{k:best,s:r<.42?0:r<.7?1:2};
}
/* 電腦的卡堆：等級分布和玩家一樣，卡片隨機 */
const aiPile=keys=>makePile(keys.map(k=>key(Math.floor(rnd()*BASE),tierOf(k))));
function aiSession(kind,nick,opp,keys,finish,lag=()=>350+rnd()*700){
  const pile=makePile(keys),ai=aiPile(keys),hp=hpFor(power(keys),power(keys));
  return{kind,ai:true,nicks:[nick,opp],titles:['',''],pile,hp,opEls:ai.els(),
    async exchange(r,mv,prev){const m=aiMove(ai.hand,prev,hp);await new Promise(z=>setTimeout(z,lag()));ai.play(m.k);return{...m,h:ai.els()}},finish};
}
/* ---- 日期（一律用台灣時間） ---- */
const DAY=86400000,TW=8*3600000;
const dayNo=t=>Math.floor((t+TW)/DAY), weekNo=t=>Math.floor((dayNo(t)+3)/7); // 週一換週
const weekEnd=t=>((weekNo(t)+1)*7-3)*DAY-TW, iso=d=>new Date(d*DAY).toISOString().slice(0,10);
const setOf=id=>root.CARD_SETS.find(s=>s.id===id);
function eventNow(t){const d=iso(dayNo(t)),e=root.EVENTS.find(e=>e[1]<=d&&d<=e[2]);if(!e)return null;const s=root.CARD_SETS.find(s=>s.ev===e[0]);return{...s,from:e[1],to:e[2],left:Math.round((Date.parse(e[2])-Date.parse(d))/DAY)+1}}
function nextEvent(t){const d=iso(dayNo(t)),e=root.EVENTS.find(e=>e[1]>d);return e&&{...root.CARD_SETS.find(s=>s.ev===e[0]),from:e[1],to:e[2]}}
/* ---- 每日任務 ---- */
const QP=[...'金木水火土'].map(e=>({k:'el'+e,n:5,t:`打出 5 張${e}屬性卡`})).concat([{k:'s0',n:6,t:'用強攻出牌 6 次'},{k:'s1',n:5,t:'用防守出牌 5 次'},{k:'s2',n:5,t:'用奇襲出牌 5 次'},{k:'ctr',n:4,t:'用剋制屬性攻擊 4 次'},{k:'read',n:4,t:'戰術剋制對手 4 次'},{k:'play',n:3,t:'打完 3 場對戰'},{k:'fuse',n:1,t:'合成 1 次卡片'},{k:'c景點',n:4,t:'打出 4 張景點卡'},{k:'c特產',n:3,t:'打出 3 張特產卡'}]);
const QCOIN={w:300,a:200,b:200,z:300};
function quests(day){const a=(day*7+3)%QP.length;let b=(day*11+8)%QP.length;if(b===a)b=(b+1)%QP.length;return[{id:'w',k:'win',n:1,t:'配對對戰拿下首勝'},{id:'a',...QP[a]},{id:'b',...QP[b]}]}
const blankDay=day=>({day,p:{},c:[],bot:0});
const today=(u,t)=>u.d&&u.d.day===dayNo(t)?u.d:blankDay(dayNo(t));
function questList(u,t){const d=today(u,t),q=quests(d.day).map(x=>{const v=Math.min(x.n,d.p[x.k]||0);return{...x,v,ok:v>=x.n,done:d.c.includes(x.id),coins:QCOIN[x.id]}});const v=q.filter(x=>x.done).length;q.push({id:'z',t:'三個任務都領完',n:3,v,ok:v>=3,done:d.c.includes('z'),coins:QCOIN.z});return q}
/* 一場對戰累積的任務進度 */
function tally(p,ev){const add=k=>p[k]=(p[k]||0)+1,r=rows()[ev.x.id],w=(a,b)=>(a===0&&b===2)||(a===1&&b===0)||(a===2&&b===1);add('el'+r[4]);add('c'+r[1]);add('s'+ev.a.s);if(ev.e0>1)add('ctr');if(w(ev.a.s,ev.b.s))add('read');return p}
/* ---- 每週排位 ---- */
const RANKS=[[0,'路邊攤',0],[100,'小吃店',100],[250,'熱炒店',200],[450,'大排檔',300],[700,'夜市頭家',500],[1000,'夜市之王',1000]];
const rankOf=p=>{let i=0;RANKS.forEach((r,j)=>{if(p>=r[0])i=j});return{i,name:RANKS[i][1],coins:RANKS[i][2],next:RANKS[i+1]||null}};
/* ---- 主題圖鑑 ---- */
const STAGE=[100,200,500];
const stageNeed=(s,i)=>Math.ceil(s.ids.length*(i+1)/3);
function setInfo(u,own,s){const have=s.ids.filter(i=>own.has(i)).length,got=(u.st&&u.st[s.id])||0,can=got<3&&have>=stageNeed(s,got);return{s,have,all:s.ids.length,got,can,coins:STAGE[got]||0}}
const ownIds=bag=>new Set(Object.keys(bag).map(k=>idOf(+k)));
/* ---- 存檔異動：輸入目前存檔，回傳要改的欄位。兩種後端共用，安全規則驗的也是這些 ---- */
const FRESH={coins:0,tea:CFG.TEA_MAX,teaHour:0,free:CFG.FREE_PULLS,pulls:0,pity:0,wins:0,losses:0,draws:0,d:{day:0,p:{},c:[],bot:0},rk:{week:0,pts:0},st:{},stl:'',ti:'',lastMatch:'',settled:''};
const ACT={
  draw(u,t){const p={pulls:u.pulls+CFG.PULL_SIZE};if(u.free>=CFG.PULL_SIZE)p.free=u.free-CFG.PULL_SIZE;else if(u.coins>=CFG.PULL_PRICE)p.coins=u.coins-CFG.PULL_PRICE;else throw Error('金幣不夠，去對戰或解任務賺一點吧');
    const g=pull(CFG.PULL_SIZE,u.pity,eventNow(t));p.pity=g.pity;return{p,out:g.cards}},
  tea(u,t){const tea=teaNow(u,t);if(tea<CFG.TEA_COST)throw Error('珍奶不夠了，整點會補滿 100 杯');return{p:{tea:tea-CFG.TEA_COST,teaHour:hour(t)}}},
  progress(u,t,add){const d=today(u,t),p={...d.p};for(const k in add)p[k]=(p[k]||0)+add[k];return{p:{d:{...d,p}}}},
  quest(u,t,id){const q=questList(u,t).find(x=>x.id===id);if(!q||q.done||!q.ok)throw Error('這個任務還不能領');const d=today(u,t);return{p:{d:{...d,c:[...d.c,id]},coins:u.coins+q.coins},out:q.coins}},
  bot(u,t){const d=today(u,t);if(d.bot>=CFG.BOT_MAX)return{p:{},out:0};return{p:{d:{...d,bot:d.bot+1},coins:u.coins+CFG.BOT_COINS},out:CFG.BOT_COINS}},
  week(u,t){const w=weekNo(t);if(u.rk.week===w)return{p:{}};const r=rankOf(u.rk.pts);return{p:{rk:{week:w,pts:0},coins:u.coins+r.coins},out:u.rk.pts?{...r,pts:u.rk.pts}:null}},
  settle(u,win,friend){const p={settled:u.lastMatch};if(friend)return{p,out:0};if(win===0){p.coins=u.coins+CFG.WIN_COINS;p.wins=u.wins+1;p.rk={...u.rk,pts:u.rk.pts+CFG.RANK_WIN}}else if(win===1){p.losses=u.losses+1;p.rk={...u.rk,pts:Math.max(0,u.rk.pts-CFG.RANK_LOSE)}}else p.draws=u.draws+1;return{p,out:win===0?CFG.WIN_COINS:0}},
  set(u,bag,id){const s=setOf(id),i=s&&setInfo(u,ownIds(bag),s);if(!i||!i.can)throw Error('還沒收集到這個階段');return{p:{st:{...u.st,[id]:i.got+1},stl:id,coins:u.coins+i.coins},out:{coins:i.coins,full:i.got===2,title:s.t}}},
  title(u,id){if(id&&u.st[id]!==3)throw Error('要先集滿這個主題');return{p:{ti:id}}}
};
/* 合成：5 張同等級 → 1 張高一級。可指定主題，優先給還沒有的那一種 */
function fuse(bag,ks,setId,t){
  const T=tierOf(ks[0]);if(ks.length!==CFG.FUSE||ks.some(k=>tierOf(k)!==T))throw Error(`要放 ${CFG.FUSE} 張同等級的卡`);if(T>=6)throw Error('鑽石卡已經是最高級');
  const b={...bag};for(const k of ks){if(!b[k])throw Error('有卡片已經不在背包裡');if(--b[k]===0)delete b[k]}
  if(Object.keys(b).length<9)throw Error('卡片太少了，合成後會不夠上場，先多抽一些');
  let id;if(setId){const s=setOf(setId),ev=eventNow(t);if(!s||(s.ev&&(!ev||ev.id!==s.id)))throw Error('這個主題現在不能指定');const own=ownIds(bag),miss=s.ids.filter(i=>!own.has(i));id=pick(miss.length?miss:s.ids)}else id=Math.floor(rnd()*BASE);
  const got=key(id,T+1);b[got]=(b[got]||0)+1;return{bag:b,got};
}
const titleOf=id=>{const s=id&&setOf(id);return s?s.t:''};
const packBag=b=>Object.entries(b).map(([k,n])=>(+k).toString(36)+(n>1?':'+n.toString(36):'')).join(',');
const unpackBag=s=>{const b={};if(s)for(const p of s.split(',')){const[k,n]=p.split(':');b[parseInt(k,36)]=n?parseInt(n,36):1}return b};
const hour=t=>Math.floor(t/3600000);
const teaNow=(u,t)=>u.teaHour===hour(t)?u.tea:CFG.TEA_MAX;
const cleanNick=s=>s.normalize('NFKC').trim();
const nickErr=s=>!/^[\u3041-\u3096\u30a1-\u30fc\u3105-\u312f\u3400-\u4dbf\u4e00-\u9fff\uac00-\ud7a3\u3005A-Za-z0-9_]+$/.test(s)?'暱稱只能用中文、英文、日文、韓文、數字和底線':s.length<2?'暱稱至少 2 個字':s.length>10?'暱稱最多 10 個字':'';
root.ENG={CFG,TIERS,BEATS,STANCE,key,idOf,tierOf,stat,total,power,elem,els,hit,hpFor,makePile,newState,legal,step,pull,aiMove,aiPile,aiSession,BASE,pick,dayNo,weekNo,weekEnd,iso,setOf,eventNow,nextEvent,questList,quests,tally,RANKS,rankOf,stageNeed,setInfo,ownIds,FRESH,ACT,fuse,titleOf,STAGE,packBag,unpackBag,hour,teaNow,cleanNick,nickErr,rnd};
})(typeof window!=='undefined'?window:globalThis);
