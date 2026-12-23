/* 畫面與操作 */
(function(){
const E=ENG,C=E.CFG,R=CARD_ROWS,L=LANG,T=L.tr,$=s=>document.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const wait=ms=>new Promise(r=>setTimeout(r,ms)),fmt=n=>Number(n).toLocaleString('en-US');
let B=null,tab='lobby',busy=false;
const SF=AUDIO.sfx,MUS={lobby:'lobby',gacha:'gacha',book:'book',fuse:'gacha',quest:'lobby',rank:'lobby',rules:'book',play:'lobby',stage:'lobby',puzzle:'book',ghost:'lobby'};
/* ---- 卡片 ---- */
const cache=new Map();
function artOf(id,t){const k=id*7+t;let a=cache.get(k);if(!a){a=ART.art(R[id],t);if(cache.size>400)cache.clear();cache.set(k,a)}return a}
/* 有真實照片就用照片；載入失敗會自動換回插圖 */
const PH=window.PHOTO_OF||{},PM=window.PHOTO_META||{},PK=window.PHOTO_PACK,PD=window.PHOTO_DATA={},pks={},PN=Object.keys(PH).length,BL='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
/* 試玩版把照片打包成 PK 裡的幾個檔；正式版每張一個檔。同名特產共用一張照片 */
const photo=id=>{const f=PH[id];return!f?'':!PK?`photo/${f}.webp`:PD[f]?'data:image/webp;base64,'+PD[f]:BL};
function needPhoto(id){const f=PH[id];if(!PK||!f||PD[f])return Promise.resolve();const n=PK[f];return pks[n]??=new Promise(z=>{const e=document.createElement('script');e.src=`photo/pack-${String(n).padStart(3,'0')}.js`;e.onload=()=>{$$('img.ph[data-w]').forEach(i=>{const k=+i.dataset.art.split(',')[0];if(PD[PH[k]]){i.removeAttribute('data-w');i.src=photo(k)}});z()};e.onerror=()=>{delete pks[n];z()};document.head.append(e)})}
/* 照片來源：[作者, 授權, 維基共享資源檔名]；'m'＝交通部觀光署；沒寫＝文化部文化資產局 */
const credit=id=>{const f=PH[id],m=PM[f];return!f?'':!m?T('文化部文化資產局'):m==='m'?T('交通部觀光署'):typeof m==='string'?m.split('|').map(x=>T(x)).join(' / '):`${m[0]}${L.now==='zh'||L.now==='ja'?'（'+m[1]+'）':' ('+m[1]+')'}`};
const creditHTML=id=>{const m=PM[PH[id]],c=esc(credit(id));return!c?'':`<p class="crd" translate="no">${T('照片')}${L.now==='zh'||L.now==='ja'?'：':': '}${Array.isArray(m)?`<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(m[2].replace(/ /g,'_'))}" target="_blank" rel="noopener">${c}, ${T('維基共享資源')}</a>`:c}</p>`};
const pic=(id,t,tag='')=>photo(id)?(needPhoto(id),`<img class="ph" ${PK&&!PD[PH[id]]?'data-w':''} src="${photo(id)}" alt="" ${tag} decoding="async" data-art="${id},${t}">${t>3?'<i class="gl"></i>':''}`):artOf(id,t);
document.addEventListener('error',e=>{const a=e.target.dataset&&e.target.dataset.art;if(!a)return;const[i,t]=a.split(',').map(Number),n=e.target.nextElementSibling;delete PH[i];if(n&&n.className==='gl')n.remove();e.target.outerHTML=artOf(i,t)},true);
const tc=c=>L.now==='zh'?c:T(c==='金'?'金＊':c);
const nameLen=s=>[...s].reduce((n,c)=>n+(/[\x00-\xff]/.test(c)?.58:1),0);
/* 卡名太長就分兩行，介紹太長就縮小字 */
function fit(n){const w=nameLen(n);if(w<=11||L.now==='zh'||L.now==='ja')return[Math.min(8.6,68/w),Math.min(12.2,66/w),''];const m=Math.max(w/2+1.5,...n.split(' ').map(nameLen));return[Math.min(5.7,70/m),Math.min(8,68/m),' w2']}
const dfs=d=>Math.min(5.1,Math.sqrt(1230/nameLen(d))).toFixed(2);
function inner(k){const s=E.stat(k),r=R[s.id],nm=L.name(s.id),ds=L.desc(s.id),[fs,f2,c]=fit(nm);
  return`<span class="cf t${s.tier}"><span class="cn"><b class="${c}" style="--fs:${fs.toFixed(2)}cqw;--fs2:${f2.toFixed(2)}cqw;font-size:var(--fs)">${esc(nm)}</b><i class="el e${r[4]}">${L.glyph(r[4])}</i></span><span class="ca">${pic(s.id,s.tier)}<span class="st">${'★'.repeat(s.tier+1)}</span>${s.star?`<span class="su">+${s.star}</span>`:''}<span class="sk">${T(E.SKILL[r[1]].n)}</span></span><span class="ty"><span>${T(r[1])}${r[7]?'・'+T(r[7]):''}</span><span>No.${String(s.id+1).padStart(4,'0')}</span></span><span class="cd" style="font-size:${dfs(ds)}cqw">${esc(ds)}</span><span class="cs"><span><i>${T('攻')}</i>${s.atk}</span><span><i>${T('守')}</i>${s.def}</span></span></span>`}
const label=k=>{const s=E.stat(k);return T(`${s.name}，${E.TIERS[s.tier].k}，${s.el}屬性，攻擊${s.atk}，防禦${s.def}`)};
const card=(k,cls='',tag='button',at='')=>`<${tag} class="card ${cls}" data-k="${k}" ${tag==='button'?`aria-label="${esc(label(k))}"`:''} ${at}>${inner(k)}</${tag}>`;
const back=el=>`<div class="card"><span class="back"><i class="el ${el?'e'+el:'q'}">${el?L.glyph(el):T('牌')}</i></span></div>`;
/* ---- 語言 ---- */
const langs=()=>`<div class="lang" role="group" aria-label="語言" translate="no">${L.list.map(k=>`<button data-lang="${k}" lang="${k==='zh'?'zh-Hant':k}" aria-pressed="${L.now===k}">${L.label[k]}</button>`).join('')}</div>`;
async function setLang(k){if(k===L.now)return;const acc=!$('#over').hidden;try{await L.set(k)}catch(e){return toast(e.message)}fan();$$('.lang [data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===k));if(B&&B.user()&&!$('#app').hidden){const y=$('#view').scrollTop;go(tab);$('#view').scrollTop=y}if(acc)account()}
function fan(){const F=['鵝鑾鼻燈塔','臺灣黑熊','藍白拖','珍珠奶茶','艋舺龍山寺'],idx=n=>R.findIndex(r=>r[0]===n);
  $('#fan').innerHTML=F.map((n,i)=>`<div style="transform:rotate(${(i-2)*9}deg) translateY(${Math.abs(i-2)*10}px);z-index:${5-Math.abs(i-2)}">${card(E.key(idx(n),[4,3,6,5,2][i]),'','div')}</div>`).join('')}
/* ---- 圖示 ---- */
const I={
 tea:'<svg viewBox="0 0 26 26"><path d="M14 9L16 1" stroke="#231a30" stroke-width="3" stroke-linecap="round"/><path d="M4 9h18l-2.500 14q-6.500 2-13 0Z" fill="#c98f5c" stroke="#231a30" stroke-width="2"/><path d="M3 9q10-7 20 0Z" fill="#fff" stroke="#231a30" stroke-width="2"/><g fill="#231a30"><circle cx="9" cy="20" r="1.700"/><circle cx="13" cy="20.500" r="1.700"/><circle cx="17" cy="20" r="1.700"/><circle cx="11" cy="16.500" r="1.700"/><circle cx="15.500" cy="16.500" r="1.700"/></g></svg>',
 coin:'<svg viewBox="0 0 26 26"><circle cx="13" cy="13" r="11" fill="#ffcf3f" stroke="#231a30" stroke-width="2"/><circle cx="13" cy="13" r="7" fill="none" stroke="#a87400" stroke-width="2"/><path d="M13 9v8M10 13h6" stroke="#a87400" stroke-width="2"/></svg>',
 snd:'<svg viewBox="0 0 24 24" fill="none" stroke="#231a30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9Z" fill="#ffcf3f"/><path d="M16.500 9q2 3 0 6M19.500 6.500q4 5.500 0 11"/></svg>',
 mute:'<svg viewBox="0 0 24 24" fill="none" stroke="#231a30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9Z" fill="#fff"/><path d="M17 9.500l5 5M22 9.500l-5 5"/></svg>',
 lobby:'<svg viewBox="0 0 24 24" fill="none" stroke="#231a30" stroke-width="2" stroke-linejoin="round"><path d="M3 10l2-6h14l2 6Z" fill="#d7363d"/><path d="M5 10v10h14V10" fill="#fff"/><path d="M10 20v-6h4v6"/></svg>',
 play:'<svg viewBox="0 0 24 24" stroke="#231a30" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M5 22V3" fill="none"/><path d="M5 4q4-2 7 0t7 0v9q-4 2-7 0t-7 0Z" fill="#d7363d"/></svg>',
 gacha:'<svg viewBox="0 0 24 24" stroke="#231a30" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="4" fill="#ffcf3f"/><circle cx="8.500" cy="8.500" r="2" fill="#d7363d"/><circle cx="15.500" cy="8.500" r="2" fill="#1d5fa8"/><circle cx="8.500" cy="15.500" r="2" fill="#1c8a56"/><circle cx="15.500" cy="15.500" r="2" fill="#231a30"/></svg>',
 book:'<svg viewBox="0 0 24 24" stroke="#231a30" stroke-width="2" stroke-linejoin="round"><path d="M12 6Q8 3 3 5v14q5-2 9 1 4-3 9-1V5q-5-2-9 1Z" fill="#fff"/><path d="M12 6v14"/></svg>',
 fuse:'<svg viewBox="0 0 24 24" stroke="#231a30" stroke-width="2" stroke-linejoin="round"><path d="M4 11h16l-2 7q-6 3-12 0Z" fill="#d7363d"/><path d="M3 11h18" stroke-linecap="round"/><path d="M12 1.500l1.600 3 3.200.5-2.300 2.200.6 3.100-3.100-1.500-3.100 1.500.6-3.100L7.200 5l3.200-.5Z" fill="#ffcf3f" stroke-width="1.500"/></svg>',
 quest:'<svg viewBox="0 0 24 24" stroke="#231a30" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M5 3h14v18l-3.500-2L12 21l-3.500-2L5 21Z" fill="#fff"/><path d="M8.500 9l2 2 4-4M8.500 15h7" fill="none"/></svg>',
 rules:'<svg viewBox="0 0 24 24" stroke="#231a30" stroke-width="2" fill="none"><circle cx="12" cy="12" r="9" fill="#fff"/><path d="M9 9.500q0-3 3-3t3 2.700q0 2-3 3.300v1.500" stroke-linecap="round"/><path d="M12 17v.5" stroke-linecap="round" stroke-width="2.500"/></svg>'};
const TABS=[['lobby','大廳'],['play','挑戰'],['gacha','抽卡'],['book','卡冊'],['fuse','合成'],['quest','任務']];
const VIEW={play:modes,stage:stages,puzzle:puzzleV,ghost:ghostV,lobby,gacha,book,fuse,quest,rank,rules};
function toast(m,bad=true){if(bad)SF('error');const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,3600)}
const guard=async f=>{if(busy)return;busy=true;try{return await f()}catch(e){toast(e.message||'發生錯誤，請再試一次')}finally{busy=false}};
function mmss(){const s=3600-Math.floor(B.now()/1000)%3600;return`${String(s/60|0).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`}
function head(){const u=B.user();if(!u)return;const t=E.teaNow(u,B.now());$('#nick').textContent=u.nick;$('#tea').innerHTML=I.tea+`${t}<small>／${C.TEA_MAX}</small>`;$('#coin').innerHTML=I.coin+fmt(u.coins);const off=AUDIO.get().off;$$('.snd').forEach(b=>{if(b.dataset.o!==String(off)){b.dataset.o=off;b.innerHTML=I[off?'mute':'snd'];b.setAttribute('aria-label',off?'開啟聲音':'關閉聲音')}});const n=$('#next');if(n)n.textContent=mmss()}
function go(t){tab=VIEW[t]?t:'lobby';AUDIO.music(MUS[tab]);if(location.hash.slice(1)!==tab)history.replaceState(null,'','#'+tab);nav();$('#view').scrollTop=0;VIEW[tab]();head()}
const PARENT={stage:'play',puzzle:'play',ghost:'play'};
function nav(){$('#nav').innerHTML=TABS.map(([k,n])=>`<button data-tab="${k}" ${k===(PARENT[tab]||tab)?'aria-current="page"':''}>${I[k]}<span>${n}${dot(k)?'<i class="dot"></i><span class="vh">有獎勵可領</span>':''}</span></button>`).join('')}
const quests=()=>E.questList(B.user(),B.now()),setInfos=()=>{const o=E.ownIds(B.bag());return CARD_SETS.map(s=>E.setInfo(B.user(),o,s))};
const day=()=>{const d=B.user().d;return d.day===E.dayNo(B.now())?d:{}},signed=()=>B.user().sg.day===E.dayNo(B.now());
const dot=k=>k==='play'?!signed()||(ready()&&!day().dz):k==='quest'?quests().some(q=>q.ok&&!q.done):k==='book'?setInfos().some(x=>x.can):k==='gacha'?B.user().free>=C.PULL_SIZE||B.user().coins>=C.PULL_PRICE:false;
const myTitle=()=>E.titleOf(B.user().ti),md=s=>s.slice(5).replace('-','/').replace(/^0/,'').replace('/0','/');
const rkNow=()=>{const r=B.user().rk;return r.week===E.weekNo(B.now())?r.pts:0};
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function evBar(){const e=E.eventNow(B.now());if(!e)return'';
  return`<button class="ev" data-act="event"><span class="evc">${[0,3,6].map((i,j)=>`<span>${card(E.key(e.ids[i],[2,5,3][j]),'','div')}</span>`).join('')}</span><span class="evt"><b>${e.n}限定卡登場</b><span>到 ${md(e.to)} 為止，每張卡有 ${C.EVENT_RATE*100}% 機率抽到節慶卡。明年同一時間會再來。</span></span></button>`}
/* ---- 主題圖鑑 ---- */
let bookTab='cards';
const seg=()=>`<div class="seg" role="tablist">${[['cards','我的卡片'],['sets','主題圖鑑']].map(([k,n])=>`<button role="tab" aria-selected="${bookTab===k}" data-seg="${k}">${n}${k==='sets'&&setInfos().some(x=>x.can)?'<i class="dot"></i>':''}</button>`).join('')}</div>`;
function sets(){const L=setInfos(),ev=E.eventNow(B.now()),full=L.filter(x=>x.have===x.all).length;
  const row=x=>{const s=x.s,need=x.got<3?E.stageNeed(s,x.got):x.all;return`<button class="set ${x.can?'can':''}" data-set="${s.id}"><span class="sa">${pic(s.ids[0],0,'loading="lazy"')}</span><span class="sn"><b>${s.n}</b><span>${x.have}／${x.all}，${x.got===3?`稱號「${s.t}」`:x.can?'有獎勵可領':`再 ${need-x.have} 種領 ${x.coins} 金幣`}</span><span class="pb"><i style="width:${x.have/x.all*100}%"></i></span></span></button>`};
  const grp=(t,f)=>{const g=L.filter(f);return g.length?`<h2 class="gh">${t}</h2><div class="sets">${g.map(row).join('')}</div>`:''},no=x=>+x.s.id.slice(1);
  $('#view').innerHTML=`<div class="wrap">${seg()}<p class="lead">不管哪個等級，擁有就算收集到。集滿可以得到專屬稱號，目前完成 ${full}／${L.length} 個。</p>${ev?grp('節慶活動中',x=>x.s.id===ev.id):''}${grp('家鄉縣市',x=>no(x)<22)}${grp('寶島主題',x=>no(x)>=22&&!x.s.ev)}${grp('節慶',x=>x.s.ev&&(!ev||x.s.id!==ev.id))}</div>`}
function setDlg(id){const s=E.setOf(id),own=E.ownIds(B.bag()),x=E.setInfo(B.user(),own,s),b=B.bag(),best=i=>{for(let t=6;t>=0;t--){const x=E.bestOf(b,i,t);if(x)return x.k}return i*7},ev=E.eventNow(B.now()),canFuse=!s.ev||(ev&&ev.id===id);
  over(`<div class="dlg wide"><h2 style="font-size:30px">${s.n}</h2><p>已收集 ${x.have}／${x.all} 種${canFuse?'':'。這是節慶卡，活動期間才抽得到'}</p><div class="sg12">${s.ids.map(i=>card(best(i),own.has(i)?'':'off','button','data-act="detail"')).join('')}</div>
  <div class="steps">${E.STAGE.map((c,i)=>`<span class="${x.got>i?'ok':''}">${E.stageNeed(s,i)} 種<b>${x.got>i?'已領':c+' 金幣'}</b></span>`).join('')}<span class="${x.got===3?'ok':''}">稱號<b>${s.t}</b></span></div>
  <div class="row">${x.can?`<button class="btn yel" data-claim="${id}">領取 ${x.coins} 金幣</button>`:''}${x.got===3?`<button class="btn" data-title="${B.user().ti===id?'':id}">${B.user().ti===id?'取下稱號':'使用這個稱號'}</button>`:canFuse&&x.have<x.all?`<button class="btn blue" data-target="${id}">去合成缺的卡</button>`:''}<button class="btn" data-act="close">關閉</button></div></div>`)}
/* ---- 合成 ---- */
const FU={t:0,ks:[],set:'',p:0};let fusing=false;
const favs=()=>E.favOf(B.user(),B.bag());
/* 可以拿去合成或當材料的卡：升過星的和鎮店之寶留著 */
function spare(){const b={...B.bag()};for(const k of Object.keys(b))if(k>=E.SG)delete b[k];for(const k of favs())if(b[k]&&--b[k]===0)delete b[k];return b}
function fuse(){
  const b=spare(),n=t=>Object.keys(b).reduce((a,k)=>a+(k%7===t?b[k]:0),0),ev=E.eventNow(B.now()),own=E.ownIds(B.bag());
  FU.ks=FU.ks.filter((k,i)=>FU.ks.slice(0,i+1).filter(x=>x===k).length<=(b[k]||0));
  const opts=[['','隨機一種卡'],...CARD_SETS.filter(s=>!s.ev||(ev&&ev.id===s.id)).map(s=>[s.id,`${s.n}（${s.ids.filter(i=>own.has(i)).length}／${s.ids.length}）`])];
  $('#view').innerHTML=`<div class="wrap"><div class="fz"><div class="wok"><h2>大鼎合成</h2><p>${C.FUSE} 張${E.TIERS[FU.t].k}換 1 張${E.TIERS[FU.t+1].k}</p><div class="pot5">${[0,1,2,3,4].map(i=>FU.ks[i]!=null?card(FU.ks[i],'','button',`data-unfuse="${i}"`):`<div class="slot">${i+1}</div>`).join('')}</div><div class="acts"><button class="btn" data-act="fill" ${n(FU.t)<C.FUSE?'disabled':''}>自動放入</button><button class="btn yel" data-act="dofuse" ${FU.ks.length===C.FUSE?'':'disabled'}>下鍋合成</button></div></div>
  <aside class="odds"><h3>想要什麼卡？</h3><label for="fset" style="font-size:15px">指定主題，優先給你還沒有的那一種</label><select id="fset">${opt(FU.set,opts)}</select><h3 style="margin-top:16px">用哪個等級？</h3><div class="tr" style="grid-template-columns:repeat(6,1fr)">${E.TIERS.slice(0,6).map((t,i)=>`<button class="t${i} q" data-ft="${i}" aria-pressed="${FU.t===i}" aria-label="${t.k}，有 ${n(i)} 張">${tc(t.c)}<small>${n(i)}</small></button>`).join('')}</div><p style="font-size:14px;color:var(--mute)">自動放入會先挑重複的，再挑最弱的。放進去的卡合成後會消失。鎮店之寶和升過星的卡不會出現在這裡。</p></aside></div><div id="flist"></div></div>`;flist()}
function flist(){const b=spare(),L=Object.keys(b).map(Number).filter(k=>k%7===FU.t).map(k=>[k,b[k]-FU.ks.filter(x=>x===k).length]).filter(x=>x[1]>0).sort((x,y)=>y[1]-x[1]||E.total(x[0])-E.total(y[0])),pg=Math.max(1,Math.ceil(L.length/24));FU.p=Math.min(FU.p,pg-1);
  $('#flist').innerHTML=L.length?`<div class="grid">${L.slice(FU.p*24,FU.p*24+24).map(([k,n])=>`<div class="it">${card(k,'','button','data-act="addfuse"')}${n>1?`<span class="cnt">×${n}</span>`:''}</div>`).join('')}</div>${pg>1?`<div class="pg"><button class="btn" data-fp="-1" ${FU.p?'':'disabled'}>上一頁</button><span>${FU.p+1}／${pg}</span><button class="btn" data-fp="1" ${FU.p<pg-1?'':'disabled'}>下一頁</button></div>`:''}`:`<div class="empty"><p>沒有${E.TIERS[FU.t].k}可以放了。</p></div>`}
function refuse(){const y=$('#view').scrollTop;fuse();$('#view').scrollTop=y}
function fill(){const b=spare(),a=[];Object.keys(b).map(Number).filter(k=>k%7===FU.t).forEach(k=>{for(let i=0;i<b[k];i++)a.push([k,i<b[k]-1?0:1])});FU.ks=a.sort((x,y)=>x[1]-y[1]||E.total(x[0])-E.total(y[0])).slice(0,C.FUSE).map(x=>x[0]);SF('board');refuse()}
async function dofuse(){if(fusing)return;fusing=true;try{
  const got=await B.fuse([...FU.ks],FU.set),fresh=B.bag()[got]===1;B.progress({fuse:1}).then(nav).catch(()=>{});SF('hit火');
  if(!calm())await Promise.all($$('.pot5 .card').map((c,i)=>c.animate([{transform:'none',opacity:1},{transform:`translateX(${(2-i)*104}%) rotate(${(i-2)*24}deg) scale(1.05)`,opacity:1,offset:.6},{transform:`translateX(${(2-i)*104}%) scale(.1)`,opacity:0}],{duration:850,easing:'ease-in',fill:'forwards'}).finished.catch(()=>{})));
  FU.ks=[];SF('t'+E.tierOf(got));over(`<div class="dlg"><h2 style="font-size:32px">合成成功！</h2><div class="live boom" style="width:min(56vw,220px);margin:0 auto">${card(got,'','div')}</div><p>${fresh?'新卡片入手':'又多一張'}：${E.TIERS[got%7].k}</p><div class="row"><button class="btn yel" data-act="close">繼續合成</button><button class="btn" data-share="${got}">分享</button></div></div>`);
 }catch(e){toast(e.message)}finally{fusing=false;if(tab==='fuse')refuse();nav()}}
/* ---- 任務 ---- */
function quest(){const q=quests(),h=q.filter(x=>x.done).length,ev=E.eventNow(B.now()),ne=E.nextEvent(B.now()),d=B.user().d,bot=d.day===E.dayNo(B.now())?d.bot:0;
  $('#view').innerHTML=`<div class="wrap"><div class="qh"><h2>今日任務</h2><p>${h===4?'今天全部領完了，明天再來。':'全部完成可以拿 1,000 金幣，剛好抽 10 張。'}每天半夜 12 點換新任務，漏掉一天也不會損失什麼。</p></div><div class="ql">${q.map(x=>`<div class="qi ${x.done?'done':''}"><div><b>${x.t}</b><div class="pb"><i style="width:${x.v/x.n*100}%"></i></div><span>${x.v}／${x.n}</span></div>${x.done?'<span class="tick">已領取</span>':`<button class="btn ${x.ok?'yel':''}" data-quest="${x.id}" ${x.ok?'':'disabled'}>${x.coins} 金幣</button>`}</div>`).join('')}</div>
  <div class="ru" style="margin-top:22px"><section class="pn"><h2>節慶活動</h2>${evBar()}${ne?`<p style="margin-top:12px">下一個節慶：${ne.n}，${md(ne.from)} 到 ${md(ne.to)}。</p>`:''}</section><section class="pn"><h2>其他金幣來源</h2><p>配對獲勝 ${C.WIN_COINS} 金幣。${C.BOT_WAIT} 秒內配不到真人，會改由電腦補位，獲勝 ${C.BOT_COINS} 金幣，今天已領 ${bot}／${C.BOT_MAX} 場。</p><p>主題圖鑑每個可領 800 金幣，排位每週結算最高 1,000 金幣。</p></section></div></div>`}
/* ---- 排位 ---- */
async function rank(){const p=rkNow(),r=E.rankOf(p),left=Math.max(0,E.weekEnd(B.now())-B.now()),dd=Math.floor(left/864e5),hh=Math.floor(left%864e5/36e5);
  $('#view').innerHTML=`<div class="wrap"><div class="ru"><section class="pn rk"><h2>${r.name}</h2><b class="rp">${p}<small> 分</small></b>${r.next?`<div class="pb"><i style="width:${(p-E.RANKS[r.i][0])/(r.next[0]-E.RANKS[r.i][0])*100}%"></i></div><p>再 ${r.next[0]-p} 分升上「${r.next[1]}」</p>`:'<p>已經是最高等級</p>'}<p>還有 ${dd} 天 ${hh} 小時結算，每週一重新開始。</p><table><tr><th>等級</th><th>分數</th><th>每週獎勵</th></tr>${E.RANKS.map((x,i)=>`<tr ${i===r.i?'class="cur"':''}><td>${x[1]}</td><td>${fmt(x[0])}</td><td>${x[2]?fmt(x[2])+' 金幣':'—'}</td></tr>`).join('')}</table><p style="font-size:14px;color:var(--mute);margin-top:8px">配對獲勝 +${C.RANK_WIN}，落敗 −${C.RANK_LOSE}，不會低於 0。電腦補位、好友對戰、單機練習都不計分。</p></section><section class="pn" id="tm"></section><section class="pn"><h2>本週排行榜</h2><div id="bd"><p>讀取中…</p></div></section></div></div>`;teamV();
  let h;try{const L=await B.board();h=!L?'<p>排行榜要正式版才有，試玩版只會記錄你自己的分數。</p>':L.length?`<table>${L.map((x,i)=>`<tr ${x.me?'class="cur"':''}><td>${i+1}</td><td style="text-align:left"><span translate="no">${esc(x.nick)}</span>${x.ti?`<small class="ti">${esc(E.titleOf(x.ti))}</small>`:''}</td><td>${E.rankOf(x.pts).name}</td><td>${fmt(x.pts)}</td></tr>`).join('')}</table>`:'<p>這週還沒有人上榜，打一場配對就是第一名。</p>'}catch(e){h=`<p>讀不到排行榜：${esc(e.message)}</p>`}
  const b=$('#bd');if(b)b.innerHTML=h}
const say=h=>new Promise(z=>{over(h);say.z=z});
async function weekly(){
  try{const w=await B.week();if(w&&w.pts){SF('win');await say(`<div class="dlg"><h2 style="font-size:32px">上週排位結算</h2><p>你拿到 ${w.pts} 分，是「${w.name}」</p><p style="font:400 24px var(--fd)">${w.coins?`獎勵 ${fmt(w.coins)} 金幣`:'這週再往上爬'}</p><div class="row"><button class="btn yel" data-act="close">收下</button></div></div>`)}head()}catch(e){}
  try{const w=await B.teamWeek();if(w&&w.pts){SF('win');await say(`<div class="dlg"><h2 style="font-size:32px">上週縣市對抗結算</h2><p>${E.countyOf(w.ct)}第 ${w.rank+1} 名，你貢獻了 ${w.pts} 分</p><p style="font:400 24px var(--fd)">${w.coins?`獎勵 ${fmt(w.coins)} 金幣`:'這週再一起衝'}</p><div class="row"><button class="btn yel" data-act="close">收下</button></div></div>`)}head()}catch(e){}
  if(!G&&!signed()&&!$('#app').hidden)signDlg();B.shareGhost();
}
/* ---- 每日簽到 ---- */
const short=n=>/^(新竹|嘉義)/.test(n)?n[1]==='竹'?'竹'+n[2]:'嘉'+n[2]:n.replace(/[縣市]$/,'');
function signDlg(){
  const n=B.user().sg.n,done=signed(),lap=Math.floor((done?n-1:n)/22),base=lap*22,names=E.ROUTE.map(E.countyOf);
  over(`<div class="dlg wide sgn"><h2 style="font-size:30px">環島集章</h2><p>${done?`累計簽到 ${n} 天，今天已經蓋章了`:`今天是第 ${n+1} 天`}${lap?`，第 ${lap+1} 圈`:''}</p><div class="stamps">${names.map((c,i)=>{const d=base+i+1,on=d<=n,now=d===n+1&&!done;return`<span class="${on?'on':''} ${now?'now':''}"><small>${d}</small><b>${short(c)}</b><em>${E.SIGN.coins(d)}</em>${E.SIGN.free(d)?'<i>+10 抽</i>':''}</span>`}).join('')}</div>
  <p style="font-size:14px;color:var(--mute)">每天的金幣越來越多，環島一圈後再往上加。漏簽只會晚一天到，不會歸零。</p><div class="row">${done?'':`<button class="btn yel" data-act="sign">蓋章，領 ${E.SIGN.coins(n+1)} 金幣</button>`}<button class="btn" data-act="close">${done?'關閉':'晚點再說'}</button></div></div>`)}
async function sign(){await guard(async()=>{const r=await B.sign();SF('board');SF('coins');SF(r.free?'t5':'t3');signDlg();const s=$$('.stamps .on').pop();if(s&&!calm())s.animate([{transform:'scale(2.2) rotate(-16deg)',opacity:0},{transform:'none',opacity:1}],{duration:380,easing:'cubic-bezier(.3,1.5,.5,1)'});toast(r.free?`第 ${r.n} 天，獲得 ${r.coins} 金幣和 ${r.free} 張免費抽卡`:`第 ${r.n} 天，獲得 ${r.coins} 金幣`,false);head();nav();team(E.TEAM.sign);if(tab==='lobby'||tab==='play')VIEW[tab]()})}
/* ---- 縣市對抗 ---- */
const team=n=>B.team(n).catch(()=>0);
async function teamV(){
  const u=B.user(),w=u.tw.week===E.weekNo(B.now())?u.tw:{...u.tw,pts:0},b=()=>$('#tm'),opts=[['','選一個縣市'],...E.ROUTE.map(i=>[i,E.countyOf(i)])];
  b().innerHTML=`<h2>縣市對抗賽</h2><p>${w.ct<0?'選一個縣市代表出戰，每週一結算。':`你代表${E.countyOf(w.ct)}，這週貢獻 ${w.pts} 分，今天 ${day().tp||0}／${C.TEAM_CAP}`}</p>${w.pts?'':`<label for="ctp" style="font-size:15px">代表縣市（開始得分後，這週就不能換）</label><select id="ctp">${opt(w.ct<0?'':w.ct,opts)}</select>`}<div id="tb" style="margin-top:10px"><p>讀取中…</p></div><p style="font-size:14px;color:var(--mute);margin-top:8px">配對獲勝 ${E.TEAM.win} 分、落敗 ${E.TEAM.lose} 分，補位、影子、闖關獲勝和殘局、簽到各 ${E.TEAM.bot} 分，夜市每攤 ${E.TEAM.night} 分。前三名縣市裡貢獻滿 ${E.TEAM.min} 分的人，各得 500、300、200 金幣。</p>`;
  let h;try{const L=await B.teamBoard();h=!L?'<p>各縣市排名要正式版才有，試玩版只會記錄你自己的分數。</p>':L.length?`<table>${L.map((x,i)=>`<tr ${x.ct===w.ct?'class="cur"':''}><td>${i+1}</td><td style="text-align:left">${E.countyOf(x.ct)}</td><td style="width:45%"><span class="pb"><i style="width:${x.pts/L[0].pts*100}%"></i></span></td><td>${fmt(x.pts)}</td></tr>`).join('')}</table>`:'<p>這週還沒有縣市得分，第一分等你來拿。</p>'}catch(e){h=`<p>讀不到排名：${esc(e.message)}</p>`}
  const z=$('#tb');if(z)z.innerHTML=h}
/* ---- 好友對戰 ---- */
function friend(){if(!ready())return toast('至少要有 5 張不同的卡才能出戰');if(B.mode==='trial')return over(`<div class="dlg"><h2 style="font-size:30px">好友對戰</h2><p>開一個房間，把 6 位數房號傳給朋友就能直接對打。這個功能需要連線，正式版上線後才能用。</p><div class="row"><button class="btn yel" data-act="close">知道了</button></div></div>`);
  over(`<div class="dlg"><h2 style="font-size:30px">好友對戰</h2><p>純切磋，沒有金幣也不算排位，每場一樣喝 ${C.TEA_COST} 杯珍奶。</p><button class="btn red" data-act="host">開房間</button><form id="jf" style="display:grid;gap:8px"><label for="rc">或輸入朋友的房號</label><input id="rc" inputmode="numeric" maxlength="6" autocomplete="off" placeholder="6 位數字" style="text-align:center;font:400 26px var(--fd);letter-spacing:.1em"><button class="btn blue">加入房間</button></form><button class="btn" data-act="close">取消</button></div>`);
  $('#jf').addEventListener('submit',e=>{e.preventDefault();const v=$('#rc').value.trim();if(!/^\d{6}$/.test(v))return toast('房號是 6 位數字');start('friend',v)})}
/* ---- 分享圖 ---- */
async function share(k){
  const s=E.stat(k),r=R[s.id],nm=L.name(s.id),ds=L.desc(s.id),W=750,H=1050,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),rr=(x,y,w,h,q,f,st=8)=>{g.beginPath();g.roundRect(x,y,w,h,q);g.fillStyle=f;g.fill();if(st){g.lineWidth=st;g.strokeStyle='#231a30';g.stroke()}},ff=n=>`${n}px ${L.now==='ko'?'Jua,':''}Huninn,"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif`;
  try{await document.fonts.load(ff(40),nm+ds+T('攻')+T('守')+T('寶島牌王')+B.user().nick)}catch(e){}
  const img=new Image(),svg=()=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(artOf(s.id,s.tier).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="750" '));await needPhoto(s.id);img.src=PK&&!PD[PH[s.id]]?svg():photo(s.id)||svg();try{await img.decode()}catch(e){img.src=svg();await img.decode()}
  const lg=(...cs)=>{const l=g.createLinearGradient(0,0,W,H);cs.forEach((x,i)=>l.addColorStop(i/(cs.length-1),x));return l};
  const fr=['#f1f1ea','#2f86e6','#e23f3a','#8b46cc',lg('#8f9bab','#f4f7fa','#a5b0bf','#eef2f6','#8592a4'),lg('#c98a12','#ffe98c','#e2a51f','#fff3b4','#bf7f0c'),lg('#8ff0ff','#ffffff','#ffb3e6','#c5b3ff','#9dffe1','#fff6a8')][s.tier],ink='#231a30';
  rr(6,6,W-12,H-12,44,fr,10);rr(34,34,W-68,92,22,'#fff',6);g.fillStyle=ink;g.textBaseline='middle';let fs=62;do{g.font=ff(fs)}while(g.measureText(nm).width>530&&(fs-=2)>20);g.textAlign='left';g.fillText(nm,58,82);
  g.beginPath();g.arc(W-84,80,36,0,7);g.fillStyle={金:'#d99a12',木:'#2f9a4a',水:'#1f7fd6',火:'#e5402f',土:'#9a6636'}[r[4]];g.fill();g.lineWidth=5;g.stroke();g.fillStyle='#fff';g.font=ff(L.now==='en'?20:46);g.textAlign='center';g.fillText(T(r[4]),W-84,82);
  g.save();g.beginPath();g.roundRect(34,144,W-68,512,16);g.clip();g.drawImage(img,34,144,W-68,512);g.restore();g.beginPath();g.roundRect(34,144,W-68,512,16);g.lineWidth=6;g.stroke();
  g.fillStyle='#ffcf3f';g.lineWidth=8;g.lineJoin='round';g.textAlign='left';g.font=ff(44);g.strokeText('★'.repeat(s.tier+1),54,622);g.fillText('★'.repeat(s.tier+1),54,622);
  rr(34,672,W-68,46,12,'#fff',0);g.fillStyle=ink;g.font=ff(30);g.fillText(T(r[1])+(r[7]?'・'+T(r[7]):''),52,696);g.textAlign='right';g.fillText('No.'+String(s.id+1).padStart(4,'0'),W-52,696);
  rr(34,732,W-68,154,14,'#fffdf6',5);g.textAlign='left';g.fillStyle=ink;const wrap=n=>{g.font=ff(n);const o=[];let ln='';for(const w of /en|ko/.test(L.now)?ds.split(/(?<= )/):ds){if(ln&&g.measureText((ln+w).trimEnd()).width>W-124&&!/^[，。、？！」]/.test(w)){o.push(ln);ln=''}ln+=w}return[...o,ln]};let dz=33,dl=wrap(dz);while(dl.length*(dz+13)>140&&dz>20)dl=wrap(--dz);dl.forEach((x,i)=>g.fillText(x,56,732+77-(dl.length-1)*(dz+13)/2+i*(dz+13)));
  [['攻',s.atk,34],['守',s.def,W/2+7]].forEach(([a,v,x])=>{rr(x,902,W/2-41,72,16,ink,0);g.fillStyle='#ffcf3f';g.font=ff(36);g.textAlign='left';g.fillText(T(a),x+20,940);g.fillStyle='#fff';g.font=ff(50);g.textAlign='right';g.fillText(v,x+W/2-60,940)});
  g.textAlign='center';g.fillStyle=ink;g.font=ff(27);{const f=L.now==='en'?`${B.user().nick}'s ${T(E.TIERS[s.tier].k)}`:L.now==='ja'?`${B.user().nick}の${T(E.TIERS[s.tier].k)}`:L.now==='ko'?`${B.user().nick}의 ${T(E.TIERS[s.tier].k)}`:`${B.user().nick} 的${E.TIERS[s.tier].k}`;g.fillText(`${T('寶島牌王')}　${f}${photo(s.id)?'　'+T('照片')+'：'+credit(s.id):''}`,W/2,1005,W-70)};
  const url=c.toDataURL('image/png'),live=B.mode==='online',file=await new Promise(z=>c.toBlob(b=>z(new File([b],'baodao-card.png',{type:'image/png'})),'image/png')),can=live&&navigator.canShare&&navigator.canShare({files:[file]});share.f=file;
  over(`<div class="dlg"><h2 style="font-size:28px">分享這張卡</h2><img src="${url}" alt="${esc(label(k))}" style="width:min(62vw,260px);margin:0 auto;display:block"><p style="font-size:15px">手機長按圖片、電腦按右鍵，就能存圖或複製。</p><div class="row">${can?'<button class="btn yel" data-act="sharego">傳給朋友</button>':''}${live&&!can?`<a class="btn yel" download="baodao-card.png" href="${url}" style="text-decoration:none;color:inherit">下載圖片</a>`:''}<button class="btn" data-act="close">關閉</button></div></div>`)}
/* ---- 大廳 ---- */
const mine=()=>Object.keys(B.bag()).map(Number),ready=()=>mine().length>=C.HAND;
function lobby(){
  const u=B.user(),ks=mine(),n=ks.length,ok=ready(),fv=n?favs():[],d=[...fv,...[...ks].sort((a,b)=>E.total(b)-E.total(a)).filter(k=>!fv.includes(k))].slice(0,5);
  $('#view').innerHTML=`<div class="lob"><div class="awn"></div><div class="lobin">${evBar()}<div><div class="shelfh" style="max-width:860px;margin:0 auto 12px"><h2>${n?'鎮店之寶':'櫃子還空著，先去戳 50 張免費卡'}</h2><p>${ok?`卡堆 ${fmt(n)} 張，戰力 ${fmt(E.might(ks,fv))}`:''}</p></div>
  <div class="shelf live">${[0,1,2,3,4].map(i=>d[i]!=null?`<div class="it">${card(d[i],'','button','data-act="detail"')}${i<fv.length?'<span class="fv">寶</span>':''}</div>`:back()).join('')}</div><div class="plank" style="max-width:900px;margin-inline:auto"></div></div>
  ${ok?'<p style="text-align:center;margin-top:-6px">每場開局保證摸到一張有「寶」字的卡，其他隨機發。<button class="lnk" data-act="favs">更換鎮店之寶</button></p>':`<div class="acts"><button class="btn yel" data-tab="gacha" style="font-size:24px;padding:12px 34px">去戳免費的 ${u.free} 張</button></div>`}
  <div class="signs"><button class="sg" style="background:var(--red)" data-act="pvp" ${ok?'':'disabled'}>配對對戰<small>贏一場 ${C.WIN_COINS} 金幣、排位 +${C.RANK_WIN}，消耗 ${C.TEA_COST} 杯珍奶</small></button><button class="sg" style="background:var(--blue)" data-act="ai" ${ok?'':'disabled'}>單機練習<small>沒有獎勵，消耗 ${C.TEA_COST} 杯珍奶</small></button></div>
  ${ok?`<div class="todo">${[['signdlg',signed(),'每日簽到',signed()?`第 ${u.sg.n} 天完成`:`領 ${E.SIGN.coins(u.sg.n+1)} 金幣`],['puzzle',!!day().dz,'每日殘局',day().dz?'今天解過了':'最高 300 金幣'],['play',(day().nm||0)>=C.NIGHT_CAP,'夜市不歸路',`今天 ${day().nm||0}／${C.NIGHT_CAP} 金幣`],['stage',Object.keys(u.tr).length>=22,'環島闖關',`${Object.keys(u.tr).length}／22 關`]].map(([k,dn,a,b])=>`<button class="${dn?'dn':''}" ${k==='signdlg'?'data-act="signdlg"':`data-tab="${k}"`}><b>${a}</b><span>${b}</span></button>`).join('')}</div>`:''}
  <div class="subs"><button class="btn" data-act="friend" ${ok?'':'disabled'}>好友對戰</button><button class="btn" data-tab="rank">排位與縣市對抗</button><button class="btn" data-tab="rules">玩法規則</button><button class="btn" data-act="account" translate="no">${L.now==='zh'?'語言 Language':T('語言')+(L.now==='en'?'':' Language')}</button></div>
  <div class="rec"><span><b>${u.wins}</b> 勝</span><span><b>${u.losses}</b> 敗</span><span><b>${u.draws}</b> 平手</span><span>已收集 <b>${fmt(new Set(Object.keys(B.bag()).map(k=>E.idOf(k))).size)}</b>／${fmt(R.length)} 種</span><span>珍奶補滿倒數 <b id="next">${mmss()}</b></span></div>
  ${B.mode==='trial'?'<p style="text-align:center;color:var(--mute);font-size:14px">試玩版：配對的對手由電腦扮演，進度只存在這個瀏覽器。</p>':''}</div></div>`}
/* ---- 抽卡 ---- */
let got=null,open=[];
const HC=['#d7363d','#1d5fa8','#1c8a56','#e07b1f','#7b3fb5'];
function gacha(){
  const u=B.user(),free=u.free>=C.PULL_SIZE,left=got?open.filter(x=>!x).length:0,can=free||u.coins>=C.PULL_PRICE;
  $('#view').innerHTML=`<div class="wrap"><div class="gx"><div class="board"><h2>戳戳樂</h2><p class="sub">${got?left?'用手指戳開每一格':'點卡片看大圖':`一次 ${C.PULL_SIZE} 張，從 ${fmt(E.BASE)} 種卡隨機抽出`}</p><div class="holes live">${Array.from({length:C.PULL_SIZE},(_,i)=>`<div class="hole ${got&&open[i]&&E.tierOf(got[i])>=4?'big':''}">${got&&open[i]?card(got[i],'','button','data-act="detail"'):`<button class="lid" style="--h:${HC[(i*3+(i>4?1:0))%5]}" ${got?`data-poke="${i}"`:'disabled'} aria-label="第 ${i+1} 格"><span>${got?'戳':i+1}</span></button>`}</div>`).join('')}</div>
  <div class="acts">${left?'<button class="btn" data-act="openall">全部戳開</button>':`<button class="btn ${free?'green':'red'}" data-act="draw" ${can?'':'disabled'}>${free?`免費抽 10 張<small>還有 ${u.free} 張免費</small>`:`抽 10 張<small>${fmt(C.PULL_PRICE)} 金幣</small>`}</button>${can?'':`<p>還差 ${fmt(C.PULL_PRICE-u.coins)} 金幣，再贏 ${Math.ceil((C.PULL_PRICE-u.coins)/C.WIN_COINS)} 場就能抽。</p><button class="btn yel" data-tab="quest">看今日任務</button>`}${ready()?'<button class="btn" data-tab="lobby">去對戰</button>':''}`}</div></div>
  <aside class="odds"><div class="pity"><b>再 ${C.PITY-u.pity} 張內必得金卡以上</b><div class="pb"><i style="width:${u.pity}%"></i></div></div><h3>每張卡的機率</h3>${E.TIERS.map((t,i)=>`<div class="od"><span>${t.k}</span><i class="t${i}" style="background:var(--f);width:${Math.max(4,t.rate*2)}%"></i><b>${t.rate}%</b></div>`).join('')}<p style="font-size:14px;color:var(--mute);margin-top:8px">先決定等級，再從 ${fmt(E.BASE)} 種卡裡平均抽一種。連續 ${C.PITY} 張沒有金卡以上時，第 ${C.PITY} 張保證是金卡。${E.eventNow(B.now())?`活動期間有 ${C.EVENT_RATE*100}% 改抽節慶卡，等級機率不變。`:''}金幣只能靠對戰獲得，不能用錢買。</p></aside></div></div>`}
async function draw(){await guard(async()=>{const b=$('[data-act=draw]');if(b)b.disabled=true;got=await B.draw();open=got.map(()=>false);nav();SF(B.user().free||B.user().pulls<=50?'board':'pay');gacha();head()});if(!got||open.every(x=>x))gacha()}
function poke(i){if(open[i])return;open[i]=true;const t=E.tierOf(got[i]),h=$$('.hole')[i];SF('poke');SF('t'+t);h.classList.add('pop');if(t>=4)h.classList.add('big');h.innerHTML=card(got[i],'','button','data-act="detail"');if(open.every(x=>x))setTimeout(()=>tab==='gacha'&&gacha(),600)}
/* ---- 卡冊 ---- */
const Q={q:'',t:'',e:'',c:'',own:'1',p:0};const CATS=[...new Set(R.map(r=>r[1]))];
const opt=(v,o)=>o.map(([k,n])=>`<option value="${k}" ${String(v)===String(k)?'selected':''}>${n}</option>`).join('');
const bar=()=>`<div class="bar"><label>搜尋<input id="fq" type="search" placeholder="找卡名、縣市" value="${esc(Q.q)}"></label><label>等級<select id="ft">${opt(Q.t,[['','所有等級'],...E.TIERS.map((t,i)=>[i,t.k])])}</select></label><label>屬性<select id="fe">${opt(Q.e,[['','所有屬性'],...'金木水火土'.split('').map(e=>[e,e+'屬性'])])}</select></label><label>類別<select id="fc">${opt(Q.c,[['','所有類別'],...CATS.map(c=>[c,c])])}</select></label><label>範圍<select id="fo">${opt(Q.own,[['1','我擁有的'],['','全部圖鑑']])}</select></label></div>`;
function found(all){
  const b=B.bag(),q0=Q.q.trim().toLowerCase(),q=q0.replace(/台/g,'臺'),m=(r,i)=>(!Q.e||r[4]===Q.e)&&(!Q.c||r[1]===Q.c)&&(!q||(r[0]+r[7]).replace(/台/g,'臺').toLowerCase().includes(q)||(L.now!=='zh'&&(L.name(i)+' '+T(r[7])).toLowerCase().includes(q0)));
  if(all){const t=+Q.t||0,o=[];R.forEach((r,i)=>{if(m(r,i))o.push(i*7+t)});return o}
  return Object.keys(b).map(Number).filter(k=>(Q.t===''||E.tierOf(k)===+Q.t)&&m(R[E.idOf(k)],E.idOf(k))).sort((x,y)=>E.tierOf(y)-E.tierOf(x)||E.total(y)-E.total(x));
}
const PER=30;
function list(){
  const all=!Q.own,L=found(all),b=B.bag(),pages=Math.max(1,Math.ceil(L.length/PER));Q.p=Math.min(Q.p,pages-1);
  const own=k=>all?E.bestOf(b,E.idOf(k),E.tierOf(k)):b[k]?{k,n:b[k]}:null;
  $('#list').innerHTML=L.length?`<div class="grid">${L.slice(Q.p*PER,Q.p*PER+PER).map(k=>{const x=own(k);return`<div class="it">${card(x?x.k:k,x?'':'off','button','data-act="detail"')}${x&&x.n>1?`<span class="cnt">×${x.n}</span>`:''}</div>`}).join('')}</div><div class="pg"><button class="btn" data-pg="-1" ${Q.p?'':'disabled'}>上一頁</button><span>${Q.p+1}／${pages}</span><button class="btn" data-pg="1" ${Q.p<pages-1?'':'disabled'}>下一頁</button></div><p style="text-align:center;color:var(--mute)">共 ${fmt(L.length)} ${all?'種':'張不同的卡'}</p>`
   :`<div class="empty">${Object.keys(b).length?'<p>沒有符合條件的卡，換個條件試試。</p>':'<p>還沒有卡，先去戳戳樂抽幾張吧。</p><button class="btn yel" data-tab="gacha">去抽卡</button>'}</div>`}
function book(){if(bookTab==='sets')return sets();$('#view').innerHTML=`<div class="wrap">${seg()}${bar()}<div id="list"></div></div>`;list()}
/* ---- 規則 ---- */
function ring(){const a='金木土水火'.split(''),P=a.map((_,i)=>{const t=(i*72-90)*Math.PI/180;return[130+88*Math.cos(t),122+88*Math.sin(t)]}),col={金:'#d99a12',木:'#2f9a4a',水:'#1f7fd6',火:'#e5402f',土:'#9a6636'};
  return`<svg viewBox="0 0 260 244" style="width:min(100%,300px);display:block;margin:0 auto" role="img" aria-label="金剋木、木剋土、土剋水、水剋火、火剋金"><defs><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5 0 10Z" fill="#231a30"/></marker></defs>${P.map((p,i)=>{const q=P[(i+1)%5],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),u=dx/l,v=dy/l;return`<path d="M${p[0]+u*32} ${p[1]+v*32}L${q[0]-u*35} ${q[1]-v*35}" stroke="#231a30" stroke-width="4" marker-end="url(#ah)"/>`}).join('')}${P.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="27" fill="${col[a[i]]}" stroke="#231a30" stroke-width="3"/><text x="${p[0]}" y="${p[1]+(L.now==='en'?5:9)}" text-anchor="middle" font-size="${L.now==='en'?15:26}" fill="#fff" style="font-family:var(--fd)">${a[i]}</text>`).join('')}<text x="130" y="129" text-anchor="middle" font-size="19" style="font-family:var(--fd)">箭頭＝剋</text></svg>`}
function rules(){
  $('#view').innerHTML=`<div class="wrap"><div class="ru">
  <section class="pn"><h2>一場怎麼打</h2><p>不用排牌組。開戰時從你擁有的卡隨機發 5 張，其中一張保證是鎮店之寶。每打出一張，就從卡堆再隨機補一張，用過的卡這一場不會再出現。</p><p>每回合兩邊同時選一張卡和一個戰術，再一起翻開。打到有一方血量歸零為止；同時歸零，剩比較多的人贏。</p><p>雙方起始血量相同，由兩人的戰力決定。戰力看卡堆平均和鎮店之寶。對手的手牌你看得到屬性，看不到是哪一張。每回合限時 ${C.ROUND_SEC} 秒。</p><p>同一張卡、同一個等級，不管有幾張，在卡堆裡都只算一張。</p></section>
  <section class="pn"><h2>三種戰術互相剋制</h2><div class="st3"><div><b class="s0">強攻</b><span>攻擊力 1.3 倍，自己的防禦只剩 0.6 倍。剋奇襲。</span></div><div><b class="s1">防守</b><span>防禦力 1.4 倍，攻擊 0.6 倍。遇到強攻會用 1.1 倍反擊。剋強攻。</span></div><div><b class="s2">奇襲</b><span>攻擊力 0.9 倍，對手若選防守，直接無視他的防禦。剋防守。</span></div></div></section>
  <section class="pn"><h2>卡片技能</h2><p>每個類別有自己的技能，打出來就會發動。</p><div class="skl">${Object.entries(E.SKILL).map(([c,x])=>`<p><b><span>${c}</span>・<span>${x.n}</span></b><span>${x.d}</span></p>`).join('')}</div></section>
  <section class="pn"><h2>同鄉連線</h2><p>接著打出跟上一張同縣市的卡，攻擊力 +${C.CHAIN*100}%。可以連線的手牌會有「同鄉」標記。</p><h2 style="margin-top:16px">鎮店之寶與升星</h2><p>選 ${C.FAV} 張愛卡當鎮店之寶，每場開局保證摸到其中一張。</p><p>用多餘的卡當材料可以幫卡片升星，每顆星攻守各 +${C.STAR*100}%，最多 ${C.STAR_MAX} 顆。等級越高的材料點數越多，同名的卡算 5 倍。</p></section>
  <section class="pn"><h2>挑戰模式</h2><p>環島闖關有 22 關，每顆新的星 100 金幣。夜市不歸路每天最多領 ${C.NIGHT_CAP} 金幣，每日殘局依成績給 100 到 300 金幣。影子對戰獲勝 ${C.BOT_COINS} 金幣，和電腦補位合計每天 ${C.BOT_MAX} 場。</p></section>
  <section class="pn"><h2>簽到與縣市對抗</h2><p>第 1 天簽到 100 金幣，之後每天多 20，第 22 天 520。繞完一圈後每圈再多 100，最多加到 500。第 7、14、22 天各送 10 張免費抽卡。漏簽不歸零。</p><p>選一個縣市代表出戰，打對戰和挑戰都會加分，每人每天最多 ${C.TEAM_CAP} 分，每週一結算。</p></section>
  <section class="pn"><h2>五行相剋</h2>${ring()}<p style="margin-top:8px">打你剋的屬性，攻擊力變 1.5 倍；打剋你的屬性，只剩 0.75 倍。</p></section>
  <section class="pn"><h2>七個等級</h2><table><tr><th>等級</th><th>能力倍率</th><th>攻＋守約</th><th>抽中機率</th></tr>${E.TIERS.map(t=>`<tr><td>${t.k}</td><td>${t.mul}</td><td>${fmt(t.mul*1000)}</td><td>${t.rate}%</td></tr>`).join('')}</table></section>
  <section class="pn"><h2>珍奶與金幣</h2><p>珍奶就是體力，上限 ${C.TEA_MAX} 杯，每場對戰喝掉 ${C.TEA_COST} 杯，每到整點自動補滿。</p><p>配對對戰獲勝拿 ${C.WIN_COINS} 金幣，平手和落敗沒有。等 ${C.BOT_WAIT} 秒配不到真人會由電腦補位，獲勝 ${C.BOT_COINS} 金幣，每天最多 ${C.BOT_MAX} 場。單機練習和好友對戰沒有獎勵。</p><p>${fmt(C.PULL_PRICE)} 金幣可以抽 10 張。每日任務一天最多 1,000 金幣。新帳號送 ${C.FREE_PULLS} 張免費抽卡。</p></section>
  <section class="pn"><h2>合成與圖鑑</h2><p>${C.FUSE} 張同等級的卡可以合成 1 張高一級的卡，還能指定主題，優先拿到你沒有的那一種。</p><p>主題圖鑑有 22 個縣市、10 個寶島主題和 7 個節慶。收集到三分之一、三分之二、全部，分別拿 100、200、500 金幣，集滿再送稱號。</p></section>
  <section class="pn"><h2>保底與節慶</h2><p>連續 ${C.PITY} 張沒有金卡以上，第 ${C.PITY} 張保證是金卡，隔天再抽也會接著算。</p><p>春節、元宵、媽祖遶境、端午、中元、中秋、冬至跨年期間，每張卡有 ${C.EVENT_RATE*100}% 機率換成節慶卡，等級機率不變。節慶卡每年都會回來。</p></section>
  <section class="pn"><h2>關於卡池</h2><p>${fmt(E.BASE)} 種常態卡加 ${R.length-E.BASE} 種節慶卡：<br>${CATS.map(c=>`<span class="ct"><span>${c}</span> ${fmt(R.filter(r=>r[1]===c).length)}</span>`).join(' ')}</p><p>景點與鄉鎮資料取自交通部觀光署「景點－觀光資訊資料庫」，古蹟資料取自文化部文化資產局，依政府資料開放授權條款使用。</p><p>${PN} 張卡使用真實照片，來自文化部文化資產局、交通部觀光署、各縣市政府與國家風景區管理處的開放資料，以及維基共享資源的自由授權照片。照片經過裁切，點開卡片會標示作者與授權；同名特產共用照片。其他卡面為本遊戲繪製的插圖；名稱中的品牌屬於各自所有人。</p></section></div></div>`}
/* ---- 挑戰模式 ---- */
const cardNo=n=>Math.max(0,R.findIndex(r=>r[0]===n)),deckOf=()=>({nick:B.user().nick,keys:mine(),fav:favs()});
function modes(){
  const u=B.user(),d=day(),clr=Object.keys(u.tr).length,st=Object.values(u.tr).reduce((a,b)=>a+b,0),nx=E.STAGES[Math.min(21,clr)],pz=E.puzzle(E.dayNo(B.now())),ok=ready(),R0=nightLoad();
  const M=[['stage','環島闖關',E.setOf('s'+nx.ct).ids[0],`22 縣市各有一位關主和特殊規則。目前 ${clr}／22 關，${st}／66 顆星。`,clr<22?`前往第 ${clr+1} 關`:'挑戰三顆星','data-tab="stage"'],
   ['night','夜市不歸路',E.setOf('s22').ids[0],`血量不回滿，一攤一攤打下去，每贏一攤選一個強化。最高紀錄 ${u.nb} 攤，今天已領 ${d.nm||0}／${C.NIGHT_CAP} 金幣。`,R0?`繼續第 ${R0.n} 攤`:'開始擺攤','data-act="night"'],
   ['puzzle','每日殘局',E.idOf(pz.me[0]),'全台玩家今天面對同一副牌，只有一次機會。對手的牌全部攤開，看你怎麼解。',d.dz?'今天解過了':'開始解題','data-tab="puzzle"'],
   ['ghost','影子對戰',favs()[0]!=null?E.idOf(favs()[0]):0,'挑戰其他玩家的卡堆，由電腦代打，對方不用在線上。','挑選對手','data-tab="ghost"']];
  $('#view').innerHTML=`<div class="wrap"><div class="qh"><h2>挑戰</h2></div><button class="signb ${signed()?'':'yet'}" data-act="signdlg"><b>環島集章</b><span>${signed()?`累計簽到 ${u.sg.n} 天，明天可以領 ${E.SIGN.coins(u.sg.n+1)} 金幣`:`今天還沒簽到，可以領 ${E.SIGN.coins(u.sg.n+1)} 金幣`}</span></button>
  <div class="modes">${M.map(([k,n,id,t,b,at])=>`<section class="mode"><div class="mp">${pic(id,0)}</div><div><h3>${n}</h3><p>${t}</p><button class="btn ${k==='night'?'red':'yel'}" ${at} ${ok?'':'disabled'}>${b}</button></div></section>`).join('')}</div>${ok?'':'<p style="text-align:center;margin-top:14px">至少要有 5 張不同的卡才能挑戰，先去抽卡吧。</p>'}
  <h2 class="gh">挑戰稱號</h2><div class="xt">${Object.entries(E.XT).map(([id,x])=>`<div class="${x.ok(u)?'got':''}"><b>${x.t}</b><span>${x.d}</span>${x.ok(u)?`<button class="btn" data-title="${u.ti===id?'':id}">${u.ti===id?'取下稱號':'使用這個稱號'}</button>`:''}</div>`).join('')}</div></div>`}
/* 環島闖關 */
const stars3=n=>`<span class="s3" role="img" aria-label="${n} 顆星">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}">★</i>`).join('')}</span>`;
function stages(){const u=B.user(),open=Object.keys(u.tr).length;
  $('#view').innerHTML=`<div class="wrap"><div class="qh"><h2>環島闖關</h2><p>從基隆出發繞一圈，再跳島到金門。每拿到一顆新的星，領 100 金幣。</p></div><div class="sets">${E.STAGES.map((g,i)=>{const s=u.tr[i]||0,lock=i>open;return`<button class="set stg ${lock?'lock':''} ${i===open?'can':''}" data-stage="${i}" ${lock?'disabled':''}><span class="sa">${pic(E.setOf('s'+g.ct).ids[0],0,'loading="lazy"')}</span><span class="sn"><small>第 ${i+1} 關 <span>${E.countyOf(g.ct)}</span></small><b>${g.boss}</b>${lock?'<span>過前一關才能挑戰</span>':stars3(s)}</span></button>`}).join('')}</div><div class="acts"><button class="btn" data-tab="play">回挑戰</button></div></div>`;
  const c=$('.stg.can');if(c&&open>3)c.scrollIntoView({block:'center'})}
function stageDlg(i){const g=E.STAGES[i],s=B.user().tr[i]||0;
  over(`<div class="dlg"><h2 style="font-size:30px">${g.boss}</h2><p>第 ${i+1} 關 <span>${E.countyOf(g.ct)}</span></p>${stars3(s)}<ul class="rl">${g.rules.map(r=>`<li>${r.t}</li>`).join('')}</ul><div class="crit"><p>★ 打倒關主</p><p>★ 剩下一半以上的血量</p><p>★ 6 回合內獲勝</p></div><p style="font-size:14px;color:var(--mute)">關主的卡有一半來自${E.countyOf(g.ct)}，容易同鄉連線。你收集的卡越多，闖關血量越高，目前 +${Math.round(E.collect(mine())*100)}%。</p><div class="row"><button class="btn red" data-sgo="${i}">出發<small>消耗 ${C.TEA_COST} 杯珍奶</small></button><button class="btn" data-act="close">關閉</button></div></div>`)}
async function stageGo(i){
  let s;await guard(async()=>{await B.tea();s=E.stageSession(i,deckOf())});if(!s)return;
  s.tips=E.STAGES[i].rules.map(r=>r.t);
  s.after=async(st,win)=>{const n=E.stageStars(st);let c=0,er='';if(n)try{c=await B.stage(i,n)}catch(e){er=e.message}if(n)team(E.TEAM.stage);head();if(c)SF('coins');
    const half=st.hp[0]>=st.max[0]*.5,all=Object.keys(B.user().tr).length;
    over(`<div class="dlg"><h2 style="color:${n?'var(--red)':'var(--blue)'}">${n?'過關！':'沒過關'}</h2>${stars3(n)}<div class="crit"><p class="${n?'ok':''}">★ 打倒關主</p><p class="${n&&half?'ok':''}">★ 剩下一半以上的血量</p><p class="${n&&st.round<=6?'ok':''}">★ 6 回合內獲勝</p></div><p>${st.late?'回合到了，關主還站著。':`打了 ${st.round} 回合`}</p><p style="font:400 22px var(--fd)">${er?esc(er):c?`獲得 ${c} 金幣`:n?'這關的星星之前拿過了':'換個戰術或先把卡升級再來'}</p>${n&&all===22&&i===21&&c?'<p class="up">環島完成！可以到挑戰頁換上稱號「環島冠軍」</p>':''}<div class="row">${n&&i<21?`<button class="btn yel" data-sgo="${i+1}">下一關</button>`:''}<button class="btn ${n?'':'yel'}" data-sgo="${i}">再打一次</button><button class="btn" data-act="tomap">回地圖</button></div></div>`)};
  await fight(s)}
/* 夜市不歸路 */
let NR=null;const NK=()=>'baodao-night-'+B.user().nick;
function nightLoad(){try{const x=JSON.parse(localStorage.getItem(NK()));return x&&x.n>1&&x.hp>0?x:null}catch(e){return null}}
const nightSave=x=>{try{x?localStorage.setItem(NK(),JSON.stringify(x)):localStorage.removeItem(NK())}catch(e){}};
function nightDlg(){SF('open');const R0=nightLoad();
  if(R0){NR=R0;return nightPickDlg()}
  over(`<div class="dlg"><h2 style="font-size:30px">夜市不歸路</h2><ul class="rl"><li>血量一路帶下去，不會自動回滿</li><li>每贏一攤，三個強化選一個</li><li>隨時可以收攤領錢，打輸只拿一半</li><li>越後面的攤越強，每 5 攤有一個大魔王</li></ul><p>出發時喝 ${C.TEA_COST} 杯珍奶，之後每攤都不用。今天還能領 ${Math.max(0,C.NIGHT_CAP-(day().nm||0))} 金幣，領滿後仍可以挑戰紀錄。</p><div class="row"><button class="btn red" data-act="nightnew">開始擺攤</button><button class="btn" data-act="close">關閉</button></div></div>`)}
async function nightNew(){let ok=false;await guard(async()=>{await B.tea();NR=E.nightStart(mine(),favs());ok=true});if(ok)nightFight()}
async function nightFight(){const R0=NR;nightSave(null);const s=E.nightSession(R0,deckOf());s.tips=[`贏了 +${E.nightCoins(R0.n)} 金幣`,...new Set(R0.b)].map(k=>{const b=E.buffOf(k),n=R0.b.filter(x=>x===k).length;return b?`<span>${b.n}</span>${n>1?' ×'+n:''}`:k});
  s.after=async(st,win)=>{if(win===0){R0.hp=st.hp[0];R0.coins+=E.nightCoins(R0.n);R0.n++;R0.pk=E.nightPick(R0).map(b=>b.k);nightSave(R0);team(E.TEAM.night);SF('coins');return nightPickDlg()}
    R0.lost=true;await nightEnd()};
  await fight(s)}
function nightPickDlg(){const x=NR;if(!x.pk)x.pk=E.nightPick(x).map(b=>b.k);
  over(`<div class="dlg"><h2 style="font-size:28px">第 ${x.n-1} 攤打贏了</h2><p>累積 ${x.coins} 金幣，血量 ${fmt(x.hp)}／${fmt(x.max)}</p><span class="pb"><i style="width:${x.hp/x.max*100}%"></i></span><p style="font:400 19px var(--fd)">選一個強化，繼續第 ${x.n} 攤${x.n%5===0?'（大魔王）':''}</p><div class="bf">${x.pk.map(k=>{const b=E.buffOf(k);return`<button data-buff="${k}"><b>${b.n}</b><span>${b.d}</span></button>`}).join('')}</div><button class="btn" data-act="nightend">收攤，領 ${x.coins} 金幣</button></div>`)}
function nightPick(k){const b=E.buffOf(k);if(!NR||!b)return;SF('t2');if(b.f)NR.b.push(k);if(b.now)b.now(NR);NR.pk=null;return nightFight()}
async function nightEnd(){const x=NR;if(!x)return;NR=null;nightSave(null);const won=x.n-1,c=x.lost?Math.floor(x.coins/2):x.coins,best=B.user().nb;let got=0,er='';try{got=await B.night(won,c)}catch(e){er=e.message}if(got)SF('coins');head();
  over(`<div class="dlg"><h2 style="font-size:32px">${x.lost?'這攤沒撐住':'收攤'}</h2><p>今晚打贏 ${won} 攤</p>${won>best?'<p class="up">刷新個人紀錄！</p>':`<p>最高紀錄 ${best} 攤</p>`}<p style="font:400 22px var(--fd)">${er?esc(er):got?`獲得 ${got} 金幣`:c?'今天的夜市金幣已經領滿':'沒有金幣，下次早點收攤'}</p>${won>=12&&best<12?'<p>解鎖稱號「夜市傳說」，可以到挑戰頁換上。</p>':''}<div class="row"><button class="btn yel" data-act="nightnew">再擺一次<small>消耗 ${C.TEA_COST} 杯珍奶</small></button><button class="btn" data-act="tomodes">回挑戰</button></div></div>`)}
/* 每日殘局 */
let PZ=null,pzBusy=false;const ZK=()=>'baodao-puzzle-'+B.user().nick,SQ=['強攻','防守','奇襲'];
function pzInit(){const n=E.dayNo(B.now());if(!PZ||PZ.q.day!==n){PZ={q:E.puzzle(n),plan:[null,null,null,null,null],done:null};try{const x=JSON.parse(localStorage.getItem(ZK()));if(x&&x.day===n&&day().dz)PZ.done=x}catch(e){}}}
function puzzleV(){
  pzInit();const{q,plan,done}=PZ,used=new Set((done?done.plan:plan).filter(Boolean).map(x=>x[0])),P=done?done.plan:plan,lost=day().dz&&!done;let ev=null;if(done)ev=E.pzRun(q,done.plan).ev;
  const cats=[...new Set([...q.me,...q.op].map(k=>E.stat(k).cat))];
  $('#view').innerHTML=`<div class="wrap pz"><div class="qh"><h2>每日殘局 #${q.no}</h2><p>${done||lost?'今天解過了，半夜 12 點換新題目。':'把 5 張卡排好順序，再決定每張的戰術。打完 5 回合，剩餘血量贏越多越好。'}</p></div>
  <p class="pzl">對手會這樣出</p><div class="pzr">${q.op.map((k,i)=>`<div>${card(k,'','button','data-act="detail"')}<span class="sb s${q.s[i]} on">${SQ[q.s[i]]}</span></div>`).join('')}</div>
  <p class="pzl">你的出牌順序</p><div class="pzr me">${P.map((x,i)=>`<div>${x?card(x[0],'','button',done?'data-act="detail"':`data-pzx="${i}"`):`<div class="slot">${i+1}</div>`}${x?done?`<span class="sb s${x[1]} on">${SQ[x[1]]}</span>`:`<button class="sb s${x[1]} on" data-pzs="${i}" aria-label="切換戰術">${SQ[x[1]]}</button>`:'<span class="sb no">戰術</span>'}<em id="pe${i}">${ev?pzNum(ev[i]):''}</em></div>`).join('')}</div>
  ${done?pzBox():lost?'':`<p class="pzl">手牌</p><div class="pzr hd">${q.me.map(k=>used.has(k)?'<div></div>':`<div>${card(k,'','button',`data-pz="${k}"`)}</div>`).join('')}</div>`}
  <div class="acts">${done||lost?'':`<button class="btn red" data-act="pzgo" ${plan.every(Boolean)?'':'disabled'}>攤牌<small>一天只有一次機會</small></button>`}<button class="btn" data-tab="play">回挑戰</button></div>
  <section class="pn" style="margin-top:18px"><h2>這題用到的技能</h2><p>雙方血量都是 ${fmt(q.hp)}。連續打同縣市的卡會同鄉連線，攻擊力 +${C.CHAIN*100}%。血量歸零也會打完 5 回合。</p><div class="skl">${cats.map(c=>`<p><b><span>${c}</span>・<span>${E.SKILL[c].n}</span></b><span>${E.SKILL[c].d}</span></p>`).join('')}</div></section></div>`}
const pzNum=e=>`<b class="g">−${fmt(e.d1)}</b><b class="r">−${fmt(e.d0)}</b>`;
function pzPut(k){if(pzBusy)return;const i=PZ.plan.findIndex(x=>!x);if(i<0)return;SF('pick');PZ.plan[i]=[k,0];keepY(puzzleV)}
function pzOut(i){if(pzBusy)return;SF('drop');PZ.plan[i]=null;keepY(puzzleV)}
function pzTurn(i){if(pzBusy)return;const x=PZ.plan[i];x[1]=(x[1]+1)%3;SF('s'+x[1]);keepY(puzzleV)}
const keepY=f=>{const y=$('#view').scrollTop;f();$('#view').scrollTop=y};
async function pzgo(){if(pzBusy||!PZ.plan.every(Boolean))return;pzBusy=true;try{
  const{q,plan}=PZ,run=E.pzRun(q,plan),all=E.pzAll(q),g=E.pzGrade(all,run.score);await B.puzzle(g.coins);
  $$('.pz button').forEach(b=>b.disabled=true);for(let i=0;i<5;i++){SF('hit'+(run.ev[i].d1>=run.ev[i].d0?run.ev[i].x:run.ev[i].y).el);const z=$('#pe'+i);if(z){z.innerHTML=pzNum(run.ev[i]);if(!calm())z.animate([{transform:'scale(1.7)'},{transform:'none'}],{duration:260})}await wait(calm()?120:620)}
  PZ.done={day:q.day,plan,score:run.score,...g,top:all.top,best:all.top===run.score};try{localStorage.setItem(ZK(),JSON.stringify(PZ.done))}catch(e){}
  SF(g.grade==='S'?'t6':g.grade==='A'?'t5':'t3');SF('coins');team(E.TEAM.puzzle);head();nav();if(tab==='puzzle'){puzzleV();$('.pzb')?.scrollIntoView({block:'center'})}
 }catch(e){toast(e.message)}finally{pzBusy=false}}
const pzText=()=>{const d=PZ.done,ev=E.pzRun(PZ.q,d.plan).ev,l=[`${T('寶島牌王')} ${T('每日殘局')} #${PZ.q.no}`,d.best?T(`${d.grade} 級，最佳解！`):T(`${d.grade} 級，贏過 ${d.pct}% 的打法`),ev.map(e=>e.d1>e.d0?'🟩':e.d1<e.d0?'🟥':'⬜').join('')];if(B.mode==='online')l.push(location.origin+location.pathname);return l.join('\n')};
const pzBox=()=>{const d=PZ.done;return`<div class="pzb"><b class="gr">${d.grade}</b><div><p style="font:400 21px var(--fd)">${d.best?'最佳解！沒有更好的打法了':`贏過 ${d.pct}% 的打法`}</p><p>你${d.score>=0?'領先':'落後'} ${fmt(Math.abs(d.score))} 血量，最佳解領先 ${fmt(d.top)}</p><textarea id="pzt" readonly rows="4" translate="no" aria-label="分享文字">${esc(pzText())}</textarea><button class="btn yel" data-act="pzcopy">複製結果給朋友</button></div></div>`};
async function pzcopy(){const t=$('#pzt');try{await navigator.clipboard.writeText(t.value);toast('已經複製，貼到 LINE 或 Threads 就能分享',false)}catch(e){t.focus();t.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}toast(ok?'已經複製，貼到 LINE 或 Threads 就能分享':'請長按上面的文字複製',false)}}
/* 影子對戰 */
const GH={list:[],last:null};
async function ghostV(){
  $('#view').innerHTML=`<div class="wrap"><div class="qh"><h2>影子對戰</h2><p>影子是其他玩家公開的一部分卡片。打贏拿 ${C.BOT_COINS} 金幣，和電腦補位合計每天 ${C.BOT_MAX} 場，今天已領 ${day().bot||0} 場。</p></div>${B.mode==='online'?`<form id="gf" class="gf"><label for="gn" class="vh">朋友的暱稱</label><input id="gn" maxlength="14" autocomplete="off" placeholder="輸入朋友的暱稱"><button class="btn blue">找影子</button></form>`:'<p class="lead">試玩版的影子由電腦產生，正式版才是真的玩家。</p>'}<div id="gl"><p class="lead">讀取中…</p></div><div class="acts"><button class="btn" data-tab="play">回挑戰</button></div></div>`;
  const f=$('#gf');if(f)f.addEventListener('submit',e=>{e.preventDefault();const n=E.cleanNick($('#gn').value);if(n)guard(async()=>{const g=await B.ghostOf(n);GH.list=[g,...GH.list.filter(x=>x.id!==g.id)];ghostList()})});
  try{GH.list=await B.ghosts();ghostList()}catch(e){const z=$('#gl');if(z)z.innerHTML=`<p class="lead">讀不到影子：${esc(e.message)}</p>`}}
function ghostList(){const z=$('#gl'),me=E.might(mine(),favs());if(!z)return;z.innerHTML=GH.list.length?`<div class="sets">${GH.list.map(g=>{const t=E.topFav(g.keys)[0],bot=g.nick.endsWith('（電腦）');return`<div class="set gh1"><span class="gc">${card(t,'','button','data-act="detail"')}</span><span class="sn"><b ${bot?'':'translate="no"'}>${esc(g.nick)}</b>${g.ti?`<small class="ti">${esc(E.titleOf(g.ti))}</small>`:''}<span>戰力 ${fmt(g.pw)}，${g.pw>me*1.15?'比你強':g.pw<me*.85?'比你弱':'跟你差不多'}</span><span>夜市最高 ${g.nb} 攤</span><button class="btn blue" data-ghost="${esc(g.id)}">開打</button></span></div>`}).join('')}</div>`:'<p class="lead">現在還沒有其他玩家的影子，過一陣子再來看看。</p>'}
async function ghostGo(g){if(!g)return;if(!ready())return toast('至少要有 5 張不同的卡才能出戰，先去抽卡吧');GH.last=g;let s;await guard(async()=>{await B.tea();s=E.aiSession({kind:'ghost',opp:g.nick,title:g.ti?E.titleOf(g.ti):'影子',foe:g.keys,lv:.5,...deckOf(),finish:async win=>({coins:win===0?await B.botWin():0})})});if(s)await fight(s)}
/* ---- 卡片大圖 ---- */
function over(h){const o=$('#over');o.innerHTML=h;o.hidden=false;const b=o.querySelector('button');b&&b.focus({preventScroll:true})}
const close=()=>{$('#over').hidden=true;$('#over').innerHTML='';if(say.z){const z=say.z;say.z=null;z()}};
function detail(k){const id=E.idOf(k),b=B.bag(),r=R[id],t0=E.tierOf(k),me=E.bestOf(b,id,t0),fv=favs(),isF=me&&fv.some(x=>E.plain(x)===E.plain(k)),sk=E.SKILL[r[1]];if(me&&!b[k])k=me.k;
  over(`<div class="dlg det"><div class="live">${card(k,'','div')}</div><div><h2 translate="no">${esc(L.name(id))}</h2>${L.now==='zh'?'':`<p class="oz" translate="no" lang="zh-Hant">${esc(r[0])}</p>`}<p style="color:var(--mute)" translate="no">${T(r[1])}${r[7]?'・'+T(r[7]):''}・${T(r[4]+'屬性')}</p>${L.now==='zh'?'':`<p translate="no">${esc(L.desc(id))}</p>`}<p class="skd"><b>${sk.n}</b><span>${sk.d}</span></p><div class="tr">${E.TIERS.map((t,i)=>{const x=E.bestOf(b,id,i);return`<button class="t${i} q" data-lv="${x?x.k:id*7+i}" aria-pressed="${t0===i}" aria-label="${t.k}，擁有 ${x?x.n:0} 張">${tc(t.c)}<small>${x?'×'+x.n:'—'}</small></button>`}).join('')}</div><p>${me?`擁有 ${me.n} 張 ${E.TIERS[t0].k}。`:`還沒抽到這張的${E.TIERS[t0].k}。`}</p>${creditHTML(id)}<div class="acts" style="justify-content:flex-start">${me?`<button class="btn yel" data-star="${k}" ${E.starOf(k)>=C.STAR_MAX?'disabled':''}>升星</button><button class="btn" data-fav="${k}">${isF?'取下鎮店之寶':'設為鎮店之寶'}</button><button class="btn" data-share="${k}">分享</button>`:''}<button class="btn" data-act="close">關閉</button></div></div></div>`)}
/* ---- 鎮店之寶 ---- */
async function setFav(k){await guard(async()=>{const p=E.plain(k);let f=favs().map(E.plain);f=f.includes(p)?f.filter(x=>x!==p):[p,...f].slice(0,C.FAV);await B.fav(f);SF('t3');toast(f.includes(p)?'已設為鎮店之寶，開局有機會摸到':'已取下',false);if(tab==='lobby')lobby()})}
function favDlg(){const f=favs(),b=B.bag(),L=mine().sort((x,y)=>E.total(y)-E.total(x)).filter(k=>!f.includes(k)).slice(0,24);
  over(`<div class="dlg wide"><h2 style="font-size:28px">鎮店之寶</h2><p>最多 ${C.FAV} 張，每場開局保證摸到其中一張。沒有自己選，就用戰力最高的 ${C.FAV} 張。</p><div class="sg12 f3">${[0,1,2].map(i=>f[i]!=null?card(f[i],'','button',`data-favx="${f[i]}"`):back()).join('')}</div><p style="font-size:15px">點上面的卡取下，點下面的卡換上。想用的不在這裡，可以到卡冊點開那張卡設定。</p><div class="sg12">${L.map(k=>card(k,'','button',`data-favx="${k}"`)).join('')}</div><div class="row"><button class="btn yel" data-act="close">完成</button></div></div>`)}
/* ---- 升星 ---- */
const SU={k:0,ks:[]};
const suVal=()=>SU.ks.reduce((a,k)=>a+E.matOf(k,SU.k),0);
function starDlg(){const k=SU.k,g=E.starOf(k),need=E.starNeed(k),v=suVal(),a=E.stat(k),z=E.stat(k+E.SG),b=spare();if(k<E.SG&&b[k]&&!favs().includes(k)&&--b[k]===0)delete b[k];
  const L=Object.keys(b).map(Number).sort((x,y)=>(E.idOf(y)===E.idOf(k))-(E.idOf(x)===E.idOf(k))||E.matOf(x,k)-E.matOf(y,k)||E.total(x)-E.total(y)),list=[];L.forEach(x=>{for(let i=0;i<b[x]&&list.length<Math.max(60,SU.ks.length+24);i++)list.push([x,i])});SU.list=list;
  const sel=(x,i)=>SU.ks.filter(q=>q===x).length>i;
  over(`<div class="dlg wide"><h2 style="font-size:28px">升到 ${g+1} 星</h2><div class="suh"><div class="live">${card(k,'','div')}</div><div><p>攻擊 ${fmt(a.atk)} → <b>${fmt(z.atk)}</b></p><p>防禦 ${fmt(a.def)} → <b>${fmt(z.def)}</b></p><span class="pb" style="margin:8px 0"><i style="width:${Math.min(100,v/need*100)}%"></i></span><p>材料 ${fmt(v)}／${fmt(need)}</p><p style="font-size:14px;color:var(--mute)">等級越高的材料點數越多，同名的卡算 5 倍。用掉的卡會消失，鎮店之寶和升過星的卡不會列出來。</p></div></div><div class="sg12 mt">${list.map(([x,i])=>card(x,sel(x,i)?'sel':'','button',`data-mat="${x}" aria-pressed="${sel(x,i)}"`)).join('')||'<p>沒有可以當材料的卡。</p>'}</div><div class="row"><button class="btn" data-act="sufill">自動放入</button><button class="btn yel" data-act="sugo" ${v>=need?'':'disabled'}>升星</button><button class="btn" data-act="close">取消</button></div></div>`)}
function suKeep(f){const y=$('.dlg')?.scrollTop||0;f();const d=$('.dlg');if(d)d.scrollTop=y}
function suFill(){SU.ks=[];const need=E.starNeed(SU.k),b=spare(),A=[];if(SU.k<E.SG&&b[SU.k]&&!favs().includes(SU.k)&&--b[SU.k]===0)delete b[SU.k];for(const x of Object.keys(b).map(Number))for(let i=0;i<b[x];i++)A.push(x);A.sort((x,y)=>(E.idOf(y)===E.idOf(SU.k))-(E.idOf(x)===E.idOf(SU.k))||E.matOf(x,SU.k)-E.matOf(y,SU.k)||E.total(x)-E.total(y));for(const x of A){if(suVal()>=need)break;SU.ks.push(x)}/* 拿掉多放的 */for(const x of[...SU.ks])if(suVal()-E.matOf(x,SU.k)>=need)SU.ks.splice(SU.ks.indexOf(x),1);if(suVal()<need)toast('材料還不夠，先多抽一些卡');suKeep(starDlg)}
async function suGo(){await guard(async()=>{const got=await B.star(SU.k,[...SU.ks]);SU.ks=[];SF('hit火');SF('t'+Math.max(3,E.tierOf(got)));over(`<div class="dlg"><h2 style="font-size:32px">升星成功！</h2><div class="live boom" style="width:min(56vw,220px);margin:0 auto">${card(got,'','div')}</div><p>現在是 ${E.starOf(got)} 星，攻守各多 ${Math.round(E.starOf(got)*C.STAR*100)}%</p><div class="row">${E.starOf(got)<C.STAR_MAX?`<button class="btn yel" data-star="${got}">繼續升星</button>`:''}<button class="btn" data-act="close">關閉</button></div></div>`);if(tab==='book')bookTab==='cards'?list():0;if(tab==='lobby')lobby()})}
/* ---- 對戰 ---- */
let G=null;
function mk(s){G={s,st:E.newState(s.hp,s.opEls,s.rule),c:null,fresh:-1,sm:0,lock:false,kind:s.kind,tl:{}};$('#battle').hidden=false;SF('found');AUDIO.music('battle')}
/* 闖關、夜市、影子：直接開打。打完呼叫 s.after */
async function fight(s){if(G)clearInterval(G.iv);G=null;close();mk(s);head();G.run=true;await play()}
async function start(kind,room=''){
  if(!ready())return toast('至少要有 5 張不同的卡才能出戰，先去抽卡吧');
  await guard(async()=>{
    let s;
    if(kind!=='ai'){const code=room==='+'?String(1e5+Math.floor(E.rnd()*9e5)):room,t0=Date.now();AUDIO.music('search');over(`<div class="dlg"><h2 style="font-size:32px" id="ms">${kind==='friend'?'準備房間':'正在找對手'}</h2>${room==='+'?`<p>把房號傳給朋友，請他按「好友對戰」輸入</p><b class="code">${code}</b>`:''}<p>${kind==='pvp'?'會先找戰力接近的人，':''}已等待 <span id="mt">0</span> 秒</p>${kind==='pvp'&&B.mode==='online'?`<p style="font-size:14px;color:var(--mute)">${C.BOT_WAIT} 秒內沒有真人，就由電腦補位（獎金 ${C.BOT_COINS}）。</p>`:''}<div class="row"><button class="btn" data-act="cancel">取消</button></div></div>`);
      const iv=setInterval(()=>{const m=$('#mt');if(m)m.textContent=Math.floor((Date.now()-t0)/1000)},500);
      try{s=await B.match(m=>{const x=$('#ms');if(x)x.textContent=m},room==='+'?'+'+code:code)}finally{clearInterval(iv);close()}
      if(!s){AUDIO.music(MUS[tab]);return}}else s=await B.practice();
    head();mk(s);setTimeout(()=>SF('slurp'),700);if(s.kind==='bot')toast(`現在沒有真人在線上，由電腦補位，獲勝 ${C.BOT_COINS} 金幣`,false);
  });
  if(!G&&AUDIO.now()==='search')AUDIO.music(MUS[tab]);
  if(G&&!G.run){G.run=true;await play()}
}
const same=k=>{const c=G.st.last[0];return c&&!G.dealing&&E.stat(k).ct===c};
function hint(){const{s,st}=G;if(G.c!=null&&s.pile.hand[G.c]!=null){const x=E.stat(s.pile.hand[G.c]),k=E.SKILL[x.cat];return`<b>${k.n}</b> <span>${k.d}</span>${same(x.k)?` <b class="ch">同鄉連線</b>`:''}`}
  return`<span>卡堆還有 ${fmt(s.pile.left())} 張</span>${st.last[0]?` <span>接著打${st.last[0]}的卡會同鄉連線</span>`:''}`}
const hpBar=i=>{const v=Math.max(0,G.st.hp[i]),m=G.st.max[i];return`<div class="hp" role="img" aria-label="生命 ${v}／${m}"><i style="transform:scaleX(${v/m})"></i><span>${fmt(v)}／${fmt(m)}</span></div>`};
function paint(mid,left,right){const{s,st}=G;
  $('#battle').innerHTML=`<div class="side op"><b><span translate="no">${esc(['ai','stage','night'].includes(s.kind)||s.nicks[1].endsWith('（電腦）')?T(s.nicks[1]):s.nicks[1])}</span>${s.titles[1]?`<small class="ti">${esc(s.titles[1])}</small>`:''}</b>${hpBar(1)}<div class="mini" aria-label="對手手牌的屬性">${[...st.opEls].map(e=>`<i class="el e${e}">${L.glyph(e)}</i>`).join('')}</div></div>
  <div class="arena live">${s.tips?`<p class="tips">${s.tips.map(x=>`<span>${x}</span>`).join('')}</p>`:''}<div class="ac" id="al">${left}</div><div class="mid" id="mid">${mid}</div><div class="ac" id="ar">${right}</div></div>
  <div><div class="side me"><b><span translate="no">${esc(s.nicks[0])}</span>${myTitle()?`<small class="ti">${esc(myTitle())}</small>`:''}</b>${hpBar(0)}<div class="mini"><span>第 ${G.show||st.round+1} 回合</span><button class="snd" data-act="mute" aria-label="聲音開關">${I[AUDIO.get().off?'mute':'snd']}</button></div></div><div class="pan"><p class="dl">${hint()}</p><div class="hand">${s.pile.hand.map((k,i)=>card(k,`${G.fresh===i?'fresh':''} ${G.c===i?'sel':''} ${same(k)?'same':''}`,'button',`data-hand="${i}" aria-pressed="${G.c===i}"`)).join('')}</div>
  <div class="ctl">${E.STANCE.map((x,i)=>`<button class="sb s${i}" data-st="${i}" aria-pressed="${G.sm===i}">${x.k}<small>${x.d}</small></button>`).join('')}<button class="sb go" data-act="play" ${G.c==null||G.lock?'disabled':''}>${G.dealing?'發牌中':G.lock?'等對手':'出牌'}</button></div></div></div>`}
/* 開場發牌：卡堆在中間，一張一張飛到手上再翻面 */
async function deal(){
  const g=G,n=g.s.pile.hand.length,total=g.s.pile.left()+n,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  g.lock=true;g.dealing=true;paint(`<div class="stack">${back()}${back()}${back()}</div><span>發牌</span>`,'','');
  const root=$('#battle'),hand=$$('.hand .card',root),foe=$$('.side.op .mini .el',root),dl=$('.dl',root),src=$('.stack',root).getBoundingClientRect();
  hand.forEach(c=>c.style.visibility='hidden');foe.forEach(c=>c.style.visibility='hidden');dl.textContent=`卡堆共 ${fmt(total)} 張`;
  const wash=$('.stack',root);SF('board');
  if(!calm)await wash.animate([{transform:'none'},{transform:'rotate(-9deg) scale(1.08)'},{transform:'rotate(9deg) scale(1.08)'},{transform:'none'}],{duration:260,iterations:2}).finished.catch(()=>{});
  await wait(120);
  const fly=async i=>{const to=hand[i].getBoundingClientRect(),f=document.createElement('div');f.className='flyer live';f.innerHTML=back();
    f.style.cssText=`position:absolute;z-index:6;left:${to.left}px;top:${to.top}px;width:${to.width}px;height:${to.height}px`;root.append(f);SF('flip');
    const dx=src.left+src.width/2-to.left-to.width/2,dy=src.top+src.height/2-to.top-to.height/2,k=src.width/to.width;
    if(!calm)await f.animate([{transform:`translate(${dx}px,${dy}px) scale(${k}) rotate(0deg)`},{transform:`translate(${dx*.45}px,${dy*.5-46}px) scale(${(k+1)/1.7}) rotate(${(i-2)*13}deg)`,offset:.55},{transform:'none'}],{duration:430,easing:'cubic-bezier(.3,.7,.3,1)',fill:'both'}).finished.catch(()=>{});
    if(G!==g)return f.remove();
    if(!calm)await f.animate([{transform:'scaleX(1)'},{transform:'scaleX(0)'}],{duration:110,fill:'forwards'}).finished.catch(()=>{});
    f.innerHTML=card(g.s.pile.hand[i],'','div');SF('pick');const t=E.tierOf(g.s.pile.hand[i]);if(t>=3)SF('t'+t);
    if(!calm)await f.animate([{transform:'scaleX(0)'},{transform:'scaleX(1.12) scaleY(1.06)'},{transform:'none'}],{duration:210,fill:'forwards'}).finished.catch(()=>{});
    hand[i].style.visibility='';f.remove()};
  const all=[];for(let i=0;i<n&&G===g;i++){dl.textContent=`卡堆還有 ${fmt(total-i-1)} 張`;if(foe[i])foe[i].style.visibility='';all.push(fly(i));await wait(calm?120:300)}
  await Promise.all(all);await wait(350);g.dealing=false;
}
const preview=()=>G.c==null?back():card(G.s.pile.hand[G.c],'','div');
function choose(){return new Promise(res=>{G.res=res;let t=C.ROUND_SEC;const draw=()=>`<big>${t}</big>秒`;paint(draw(),preview(),back());G.repaint=()=>paint(draw(),preview(),back());
  G.iv=setInterval(()=>{t--;const m=$('#mid');if(m)m.innerHTML=draw();if(t>0&&t<=5)SF(t===1?'tick0':'tick');if(t<=0){if(G.c==null)G.c=0;commit()}},1000)})}
function commit(){if(!G||!G.res||G.c==null)return;clearInterval(G.iv);const r=G.res;G.res=null;G.lock=true;SF('commit');r({k:G.s.pile.hand[G.c],s:G.sm})}
async function play(){const{s,st}=G;let win,gone=false;
  try{await deal();if(!G)return;while(!st.over){
    G.c=null;G.lock=false;G.fresh=-1;const before=[...st.hp],prev=s.pile.els(),mv=await choose(),left=preview();const slot=s.pile.play(mv.k);mv.h=s.pile.els();G.c=null;G.fresh=slot;paint('等對手<br>出牌',left,back());G.fresh=-1;if(slot>=0)SF('flip');
    const op=await s.exchange(st.round,mv,prev);if(!op){gone=true;break}
    if(!E.legal(st,op))throw Error('對手的資料不正常，這場不計');
    const ev=E.step(st,mv,op);E.tally(G.tl,ev);const after=[...st.hp];st.hp=before;G.show=st.round;SF('flip');
    paint('對決',card(ev.x.k,'goR','div')+`<span class="tag s${ev.a.s}">${E.STANCE[ev.a.s].k}</span>`,card(ev.y.k,'goL','div')+`<span class="tag s${ev.b.s}">${E.STANCE[ev.b.s].k}</span>`);
    await wait(520);st.hp=after;G.show=0;const big=ev.d1>=ev.d0?ev.x:ev.y;SF('hit'+big.el);if(ev.e0>1||ev.e1>1)setTimeout(()=>SF('crit'),170);else if((ev.a.s===1&&ev.b.s===0)||(ev.b.s===1&&ev.a.s===0))setTimeout(()=>SF('block'),90);
    if(!st.over&&st.hp[0]/st.max[0]<.3)AUDIO.music('danger');
    const tip=e=>e>1?'<small>剋制加成</small>':e<1?'<small>被剋減傷</small>':'';
    const fx=(o,h,ct)=>`<span class="fx">${o.skill?`<span>${o.skill}</span>`:o.mute?'<span>技能失效</span>':''}${o.chain?`<span class="ch">同鄉連線</span>`:''}${h?`<span class="hl">+${fmt(h)}</span>`:''}</span>`;
    $('#al').insertAdjacentHTML('beforeend',fx(ev.A,ev.h0));$('#ar').insertAdjacentHTML('beforeend',fx(ev.B,ev.h1));if(ev.A.chain)setTimeout(()=>SF('t3'),240);
    $('#ar').insertAdjacentHTML('beforeend',`<span class="dm">−${fmt(ev.d1)}${tip(ev.e0)}</span>`);$('#al').insertAdjacentHTML('beforeend',`<span class="dm">−${fmt(ev.d0)}${tip(ev.e1)}</span>`);
    [1,0].forEach((i,j)=>{const h=$$('#battle .hp')[j],v=Math.max(0,st.hp[i]);h.querySelector('i').style.transform=`scaleX(${v/st.max[i]})`;h.querySelector('span').textContent=fmt(v)+'／'+fmt(st.max[i])});
    await wait(2300)}
    win=gone?0:st.win;
    if(s.after){const g=G;g.tl.play=1;if(s.kind==='night'&&win===0)g.tl.nm=1;AUDIO.jingle(win===0?'win':win===1?'lose':'draw');g.done=true;g.fin=B.progress(g.tl).catch(()=>{});await g.fin;return await s.after(st,win)}
    const T=win===0?['贏了！','var(--red)']:win===1?['輸了','var(--blue)']:['打成平手','var(--ink)'];AUDIO.jingle(win===0?'win':win===1?'lose':'draw');
    const sub=gone?'對手離線超過 45 秒，算你贏。':win===-1?'兩邊同時倒下，血量一模一樣。':`${st.dry?'卡片打完了，':''}打了 ${st.round} 回合，剩餘血量 ${Math.round(Math.max(0,st.hp[0])/st.max[0]*100)}% 對 ${Math.round(Math.max(0,st.hp[1])/st.max[1]*100)}%`;
    const kind=G.kind,g=G,pay=kind==='pvp'||kind==='bot'||kind==='ghost';g.tl.play=1;if(win===0&&(kind==='pvp'||kind==='bot'))g.tl.win=1;over(`<div class="dlg"><h2 style="color:${T[1]}">${T[0]}</h2><p>${sub}</p><p id="rw" style="font:400 22px var(--fd)">${pay&&win===0?'正在結算獎勵…':kind==='ai'?'練習賽沒有獎勵':kind==='friend'?'好友切磋':'&nbsp;'}</p><p id="rk"></p><div class="row">${kind==='friend'?'<button class="btn yel" data-act="refriend">再約一場</button>':`<button class="btn yel" data-again="${kind==='bot'?'pvp':kind}">${kind==='ghost'?'再挑戰一次':'再打一場'}</button>`}<button class="btn" data-act="leave">${kind==='ghost'?'回影子清單':'回大廳'}</button></div></div>`);
    G.done=true;const p0=rkNow(),fin=B.progress(g.tl).catch(()=>{}).then(()=>s.finish(win)).then(r=>{const z=$('#rk');if(z&&r.rank){const p1=rkNow(),a=E.rankOf(p0),b=E.rankOf(p1);z.innerHTML=`${p1===p0?`排位維持 ${p1} 分`:`排位 ${p1>p0?'+':'−'}${Math.abs(p1-p0)}，目前 ${p1} 分`}${b.i>a.i?`<br><b class="up">升上「${b.name}」！</b>`:''}`;if(b.i>a.i)SF('t5')}if(z&&quests().some(q=>q.ok&&!q.done))z.insertAdjacentHTML('beforeend',`${z.textContent?'<br>':''}有任務完成了，記得去領`);const x=$('#rw');if(r.coins)SF('coins');if(x&&pay&&win===0)x.textContent=r.coins?`獲得 ${r.coins} 金幣`:kind==='bot'||kind==='ghost'?'今天的補位獎金已經領滿':'這場沒有獎勵';head();const n=win===0?(kind==='pvp'?E.TEAM.win:pay?E.TEAM.bot:0):win===1&&kind==='pvp'?E.TEAM.lose:0;if(n)team(n);return r}).catch(e=>{const x=$('#rw');if(x)x.textContent=e.message;else toast(e.message)});G.fin=fin;
  }catch(e){toast(e.message||'對戰中斷了');leave()}}
function leave(to){const k=G&&G.kind;if(G)clearInterval(G.iv);G=null;close();$('#battle').hidden=true;$('#battle').innerHTML='';go(typeof to==='string'?to:{ghost:'ghost',stage:'stage',night:'play'}[k]||'lobby')}
/* ---- 事件 ---- */
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b){if(e.target.id==='over'&&$('#over .det,#over .wide'))close();return}const d=b.dataset;
  if(d.tab){SF('tab');return go(d.tab)}if(d.poke!=null)return poke(+d.poke);if(d.pg){SF('tap');Q.p+=+d.pg;list();$('#view').scrollTop=0;return}
  if(d.seg){SF('tab');bookTab=d.seg;return book()}if(d.set){SF('open');return setDlg(d.set)}if(d.share!=null){SF('open');return void share(+d.share).catch(e=>{console.error(e);toast('圖片產生失敗，請再試一次')})}
  if(d.star){SF('open');SU.k=+d.star;SU.ks=[];return starDlg()}if(d.fav)return void setFav(+d.fav).then(()=>$('#over .det')&&detail(+d.fav));if(d.favx)return void setFav(+d.favx).then(favDlg);
  if(d.mat){const k=+d.mat,on=b.getAttribute('aria-pressed')==='true';SF(on?'drop':'pick');if(on)SU.ks.splice(SU.ks.indexOf(k),1);else SU.ks.push(k);return suKeep(starDlg)}
  if(d.stage){SF('open');return stageDlg(+d.stage)}if(d.sgo)return void stageGo(+d.sgo);if(d.buff)return void nightPick(d.buff);if(d.ghost){return void ghostGo(GH.list.find(g=>g.id===d.ghost))}
  if(d.pz!=null)return pzPut(+d.pz);if(d.pzx!=null)return pzOut(+d.pzx);if(d.pzs!=null)return pzTurn(+d.pzs);
  if(d.claim)return void guard(async()=>{const r=await B.claimSet(d.claim);SF('coins');SF(r.full?'t6':'t3');toast(r.full?`集滿了！獲得 ${r.coins} 金幣和稱號「${r.title}」`:`獲得 ${r.coins} 金幣`,false);if(tab==='book')book();setDlg(d.claim);nav();head()});
  if(b.hasAttribute('data-title'))return void guard(async()=>{await B.title(d.title);SF('t2');close();toast(d.title?`已使用稱號「${E.titleOf(d.title)}」`:'已取下稱號',false);head()});
  if(d.target){SF('tab');FU.set=d.target;close();return go('fuse')}if(d.ft!=null){SF('tap');FU.t=+d.ft;FU.ks=[];FU.p=0;return refuse()}if(d.fp){SF('tap');FU.p+=+d.fp;return flist()}if(d.unfuse!=null){SF('drop');FU.ks.splice(+d.unfuse,1);return refuse()}
  if(d.quest)return void guard(async()=>{const c=await B.quest(d.quest);SF('coins');SF(d.quest==='z'?'t4':'t2');toast(`獲得 ${c} 金幣`,false);if(tab==='quest')quest();nav();head()});
  if(d.lv!=null){SF('tap');return detail(+d.lv)}
  if(d.again){const f=G&&G.fin;leave();return void Promise.race([f,wait(400)]).then(()=>d.again==='ghost'?ghostGo(GH.last):start(d.again))}
  if(d.hand!=null){if(!G||G.lock)return;G.c=+d.hand;SF('pick');return G.repaint&&G.repaint()}
  if(d.st!=null){if(!G||G.lock)return;G.sm=+d.st;SF('s'+d.st);return G.repaint&&G.repaint()}
  if(d.lang){SF('tab');return void setLang(d.lang)}
  if(b.id==='nick'||d.act==='account'){SF('open');return account()}
  ({signdlg:()=>{SF('open');signDlg()},sign,favs:()=>{SF('open');favDlg()},sufill:()=>{SF('board');suFill()},sugo:suGo,night:()=>nightDlg(),nightnew:()=>nightNew(),nightend:()=>nightEnd(),pzgo,pzcopy,tomap:()=>leave('stage'),tomodes:()=>leave('play'),detail:()=>{SF('open');detail(+d.k)},close:()=>{SF('close');close()},draw,openall:()=>open.forEach((x,i)=>x||setTimeout(()=>tab==='gacha'&&got&&poke(i),i*90)),addfuse:()=>{if(FU.ks.length>=C.FUSE)return toast('已經放滿 5 張了');SF('pick');FU.ks.push(+d.k);refuse()},fill,dofuse,friend:()=>{SF('open');friend()},refriend:()=>{leave();friend()},host:()=>start('friend','+'),event:()=>{SF('open');setDlg(E.eventNow(B.now()).id)},sharego:()=>navigator.share({files:[share.f],title:T('寶島牌王')}).catch(()=>{}),pvp:()=>start('pvp'),ai:()=>start('ai'),cancel:()=>{SF('close');B.cancel()},play:commit,leave,mute:()=>{AUDIO.set('off',!AUDIO.get().off);SF('tap');head()},signout:async()=>{close();await guard(()=>B.signOut());location.hash='';location.reload()},signin:()=>signin(),reset:()=>over(`<div class="dlg"><h2 style="font-size:28px">刪除試玩進度？</h2><p>卡片、金幣和暱稱都會清空，無法復原。</p><div class="row"><button class="btn" data-act="close">保留進度</button><button class="btn red" data-act="signout">刪除並重來</button></div></div>`)})[d.act]?.()});
document.addEventListener('input',e=>{const vk={vm:'m',vs:'s'}[e.target.id];if(vk){AUDIO.set(vk,e.target.value/100);if(AUDIO.get().off)AUDIO.set('off',false),head();return}if(e.target.id==='fq'){Q.q=e.target.value;Q.p=0;clearTimeout(Q.w);Q.w=setTimeout(()=>$('#list')&&list(),160)}});
document.addEventListener('change',e=>{if(e.target.id==='ctp'){if(e.target.value==='')return;return void guard(async()=>{await B.teamPick(+e.target.value);SF('t2');toast(`這週代表${E.countyOf(+B.user().tw.ct)}出戰`,false);teamV()})}if(e.target.id==='fset'){FU.set=e.target.value;return}if(e.target.id==='vs')return SF('coins');const m={ft:'t',fe:'e',fc:'c',fo:'own'}[e.target.id];if(m){Q[m]=e.target.value;Q.p=0;list()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#over .det,#over .wide'))close()});
window.addEventListener('hashchange',()=>{if(B&&B.user()&&!G&&location.hash.slice(1)!==tab)go(location.hash.slice(1))});
window.addEventListener('beforeunload',e=>{if(G&&!G.done&&(G.kind==='pvp'||G.kind==='friend')&&B.mode==='online')e.preventDefault()});
function account(){const v=AUDIO.get();over(`<div class="dlg"><h2 style="font-size:28px" translate="no">${esc(B.user().nick)}</h2><p>${myTitle()?`稱號「${esc(myTitle())}」，`:''}累計抽了 ${fmt(B.user().pulls)} 張卡</p><div class="vol"><label for="vm">音樂</label><input type="range" id="vm" min="0" max="100" value="${v.m*100|0}"><label for="vs">音效</label><input type="range" id="vs" min="0" max="100" value="${v.s*100|0}"></div>${langs()}<div class="row">${B.mode==='trial'?'<button class="btn" data-act="reset">刪除試玩進度</button>':'<button class="btn" data-act="signout">登出</button>'}<button class="btn yel" data-act="close">關閉</button></div></div>`)}
/* ---- 登入流程 ---- */
function box(h){$('#lgbox').innerHTML=h}
function askLogin(err=''){box(B.mode==='online'?`<button class="btn yel" data-act="signin">使用 Google 帳號登入</button><p>新帳號送 ${C.FREE_PULLS} 張免費抽卡。</p><p class="err">${esc(err)}</p>`:`<button class="btn yel" data-act="signin">開始試玩</button><p>試玩版不需要登入，進度只存在這個瀏覽器，對手由電腦扮演。</p>`)}
function askNick(){box(`<form id="nf" style="display:grid;gap:10px"><label for="nn" style="font:400 22px var(--fd)">幫自己取個暱稱</label><input id="nn" maxlength="14" autocomplete="off" placeholder="2 到 10 個字，不能跟別人重複"><p class="err" id="ne" role="alert"></p><button class="btn yel">就叫這個</button></form>`);$('#nn').focus();
  $('#nf').addEventListener('submit',async e=>{e.preventDefault();const n=E.cleanNick($('#nn').value),x=E.nickErr(n);if(x){$('#ne').textContent=x;return}const b=$('#nf button');b.disabled=true;b.textContent='確認中…';try{await B.claim(n);enter()}catch(er){$('#ne').textContent=er.message;b.disabled=false;b.textContent='就叫這個'}})}
async function signin(){const b=$('[data-act=signin]');if(b)b.disabled=true;try{const r=await B.signIn();r.user?enter():askNick()}catch(e){askLogin(e.message);if(B.mode==='trial')toast(e.message)}}
function enter(){$('#login').hidden=true;$('#app').hidden=false;go(location.hash.slice(1)||'lobby');weekly()}
(async()=>{
  await L.set(L.first(),false).catch(()=>{});L.watch();fan();$('#lgl').innerHTML=langs();
  try{const cfg=window.FIREBASE_CONFIG;B=window.TEST_BACKEND||(cfg&&cfg.apiKey?await makeFirebaseBackend(cfg):makeLocalBackend());
    AUDIO.music('lobby');const r=await B.init();window.__game={B,get G(){return G}};
    if(r.signed&&r.user)enter();else if(r.signed)askNick();else askLogin()}
  catch(e){console.error(e);box(`<p class="err">連不上遊戲伺服器：${esc(e.message)}</p><button class="btn" onclick="location.reload()">重新載入</button>`)}
  let wk=0;setInterval(()=>{if(!B||!B.user()||$('#app').hidden)return;head();const w=E.weekNo(B.now()),o=B.user().rk.week;if(!G&&o&&o!==w&&wk!==w){wk=w;weekly()}},1000);
})();
})();
