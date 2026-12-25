/* 正式版後端：Google 登入、Firestore 存檔、真人即時配對。規則寫在 firestore.rules，兩邊要一起改。 */
(function(){
const E=ENG,C=E.CFG;
const CDN='https://www.gstatic.com/firebasejs/12.19.0/';
async function loadSDK(){const[a,b,c]=await Promise.all(['firebase-app','firebase-auth','firebase-firestore'].map(n=>import(CDN+n+'.js')));return{...a,...b,...c}}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const msg=e=>{const c=e&&e.code||'';
  if(/popup-closed|cancelled-popup/.test(c))return'登入視窗被關掉了，再按一次就可以';
  if(/popup-blocked/.test(c))return'瀏覽器擋住了登入視窗，請允許彈出視窗後再試';
  if(/unauthorized-domain/.test(c))return'這個網址還沒加到 Firebase 的授權網域';
  if(/permission-denied/.test(c))return'存檔沒有成功，請重新整理再試一次';
  if(/unavailable|network/.test(c))return'網路不穩，請稍後再試';
  return e&&e.message||'發生錯誤，請再試一次'};
window.makeFirebaseBackend=async(config,sdk)=>{
  const F=sdk||await loadSDK();
  const app=F.initializeApp(config),auth=F.getAuth(app),db=F.getFirestore(app);
  let uid=null,u=null,bag={},offset=0,ticket=0,stopWait=null;
  const D=(...p)=>F.doc(db,...p),U=()=>D('users',uid),now=()=>Date.now()+offset;
  const wrap=f=>async(...a)=>{try{return await f(...a)}catch(e){console.error(e);const x=Error(msg(e));x.code=e.code;throw x}};
  async function load(){
    const s=await F.getDoc(U());if(!s.exists()){u=null;return}
    const t0=Date.now();await F.updateDoc(U(),{seen:F.serverTimestamp()});
    const s2=await F.getDoc(U()),t1=Date.now();u=s2.data();offset=u.seen.toMillis()-(t0+t1)/2;u=E.full(u);
    const b=await F.getDoc(D('bags',uid));bag=E.unpackBag(b.exists()?b.data().v:'');
    if(u.lastMatch&&u.lastMatch!==u.settled)settle(u.lastMatch).catch(()=>{});
  }
  /* 讀最新存檔 → 算出異動 → 寫回，全部在同一個交易裡 */
  async function write(f,also){let out,nu;await F.runTransaction(db,async t=>{const x=E.full((await t.get(U())).data()),r=f(x);out=r.out;if(also)await also(t,r,x);if(Object.keys(r.p).length)t.update(U(),r.p);nu={...x,...r.p}});u=nu;return out}
  /* 存檔排隊，一次只寫一筆：兩筆同時寫的話，後到的會因為存檔已經變了而被規則擋下。真的被擋，等一下用最新的存檔再試一次 */
  let line=Promise.resolve();
  const inLine=f=>{const p=line.then(f);line=p.catch(()=>{});return p};
  const act=(f,also)=>inLine(async()=>{try{return await write(f,also)}catch(e){if(!e||e.code!=='permission-denied')throw e;await wait(600);return write(f,also)}});
  /* 合成與升星只動卡片：確定寫進去了，才換掉畫面上的卡 */
  const bagWrite=f=>inLine(async()=>{let r;await F.runTransaction(db,async t=>{const d=(await t.get(D('bags',uid))).data();r=f(E.unpackBag(d.v));t.set(D('bags',uid),{v:E.packBag(r.bag),n:d.n,f:d.f+1})});bag=r.bag;return r.got});
  async function spend(matchId){ // 扣 2 杯珍奶；配對賽同時登記「我進了這一場」，同一場不能進兩次
    await act(x=>{const r=E.ACT.tea(x,now());if(matchId)r.p.lastMatch=matchId;return r},t=>{if(matchId)t.set(D('matches',matchId,'joined',uid),{at:F.serverTimestamp()})});
  }
  const week=()=>act(x=>E.ACT.week(x,now()));
  const post=()=>F.setDoc(D('ranks',String(u.rk.week),'top',uid),{nick:u.nick,ti:u.ti,pts:u.rk.pts,at:F.serverTimestamp()}).catch(()=>{});
  async function settle(mid){ // 結算：自己的戰果 + 對手確認（或對手 45 秒沒回應）才入帳
    const mine=await F.getDoc(D('matches',mid,'results',uid));if(!mine.exists())return{coins:0};
    const win=mine.data().win,m=(await F.getDoc(D('matches',mid))).data();
    if(win===uid&&!m.fr){
      const op=m.p.find(x=>x!==uid),at=mine.data().at.toMillis();
      for(;;){const o=await F.getDoc(D('matches',mid,'results',op));
        if(o.exists()){if(o.data().win!==uid)throw Error('雙方戰果不一致，這場不計獎勵');break}
        if(now()-at>C.WAIT_SEC*1000+1500)break;await wait(1500)}
    }
    await week();
    const coins=await act(x=>x.settled===mid||x.lastMatch!==mid?{p:{},out:0}:E.ACT.settle(x,win===uid?0:win?1:-1,m.fr));
    if(!m.fr)await post();
    return{coins:coins||0,rank:!m.fr};
  }
  const keys=()=>Object.keys(bag).map(Number),favs=()=>E.favOf(u,bag);
  /* 影子：把自己的一部分卡公開，讓別人隨時挑戰。最多 10 分鐘更新一次 */
  let shared=0;
  async function shareGhost(force){
    if(!u||keys().length<9||(!force&&Date.now()-shared<600000))return;shared=Date.now();
    const f=favs(),rest=keys().filter(k=>!f.includes(k));while(rest.length>40-f.length)rest.splice(Math.floor(E.rnd()*rest.length),1);
    const v=[...f,...rest];await F.setDoc(D('ghosts',uid),{nick:u.nick,ti:u.ti,nb:u.nb,v:E.packBag(Object.fromEntries(v.map(k=>[k,1]))),at:F.serverTimestamp()}).catch(()=>{});
  }
  const ghost=(id,d)=>{const v=Object.keys(E.unpackBag(d.v)).map(Number).filter(k=>E.legal({used:new Set(),opEls:'金木水火土'},{k,s:0}));return{id,nick:d.nick,ti:d.ti,nb:d.nb,keys:v,pw:E.might(v)}};
  const teams=async w=>(await F.getDocs(F.query(F.collection(db,'teams',String(w),'c'),F.limit(22)))).docs.map(d=>({ct:+d.id,pts:d.data().pts})).sort((a,b)=>b.pts-a.pts);
  function session(mid,m,pile){ // 每個人的手牌只在自己的瀏覽器；對手只看得到屬性，打出來才知道是哪張
    const me=m.p.indexOf(uid),op=m.p[1-me];
    return{kind:m.fr?'friend':'pvp',nicks:[m.nick[me],m.nick[1-me]],titles:[E.titleOf(m['t'+me]),E.titleOf(m['t'+(1-me)])],pile,rule:{},hp:[E.hpFor(m.w0,m.w1),E.hpFor(m.w0,m.w1)],opEls:m['e'+(1-me)],
      async exchange(r,mv){
        await F.setDoc(D('matches',mid,'moves',r+'_'+uid),{r,k:mv.k,s:mv.s,h:mv.h,at:F.serverTimestamp()});
        return new Promise(res=>{let un=()=>{};const to=setTimeout(()=>{un();res(null)},C.WAIT_SEC*1000);
          un=F.onSnapshot(D('matches',mid,'moves',r+'_'+op),s=>{if(s.exists()){clearTimeout(to);un();const d=s.data();res({k:d.k,s:d.s,h:d.h})}},()=>{clearTimeout(to);res(null)})});
      },
      async finish(win){
        await F.setDoc(D('matches',mid,'results',uid),{win:win===0?uid:win===1?op:'',at:F.serverTimestamp()});
        return settle(mid);
      }};
  }
  async function tryPair(power,pile,room){
    const q=await F.getDocs(F.query(F.collection(db,'queue'),F.where('match','==',''),F.where('room','==',room),F.limit(30)));
    const list=q.docs.map(d=>({id:d.id,...d.data()})).filter(d=>d.id!==uid&&d.v===2&&d.at&&now()-d.at.toMillis()<30000).sort((a,b)=>Math.abs(a.power-power)-Math.abs(b.power-power)).slice(0,3);
    for(const o of list){
      const mref=F.doc(F.collection(db,'matches'));
      const m=await F.runTransaction(db,async t=>{
        const mine=await t.get(D('queue',uid)),his=await t.get(D('queue',o.id));
        if(!mine.exists()||mine.data().match||!his.exists()||his.data().match||his.data().room!==room)return null;
        const h=his.data(),m={p:[uid,o.id],nick:[u.nick,h.nick],w0:power,w1:h.power,e0:pile.els(),e1:h.els,t0:u.ti,t1:h.ti,fr:room!=='',at:F.serverTimestamp()};
        t.set(mref,m);t.update(D('queue',o.id),{match:mref.id});t.delete(D('queue',uid));return m;
      }).catch(e=>{if(/permission|aborted|failed-precondition/.test(e.code||''))return null;throw e});
      if(m)return{id:mref.id,m};
    }
    return null;
  }
  return{
    mode:'online',now,
    init:wrap(async()=>{const x=await new Promise(r=>{const un=F.onAuthStateChanged(auth,v=>{un();r(v)})});if(!x)return{signed:false};uid=x.uid;await load();return{signed:true,user:u,bag}}),
    signIn:wrap(async()=>{const p=new F.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});const r=await F.signInWithPopup(auth,p);uid=r.user.uid;await load();return{signed:true,user:u,bag}}),
    signOut:wrap(async()=>{await F.signOut(auth);uid=u=null;bag={}}),
    claim:wrap(async nick=>{
      const nk=nick.toLowerCase();
      await F.runTransaction(db,async t=>{
        const n=await t.get(D('nicknames',nk));if(n.exists())throw Error('這個暱稱已經有人用了，換一個吧');
        t.set(D('nicknames',nk),{uid,nick});
        t.set(U(),{...JSON.parse(JSON.stringify(E.FRESH)),nick,seen:F.serverTimestamp()});
        t.set(D('bags',uid),{v:'',n:0,f:0});
      });
      await load();return{user:u,bag}}),
    user:()=>u,bag:()=>bag,
    draw:wrap(()=>inLine(async()=>{
      let got,nu,nb;await F.runTransaction(db,async t=>{
        const x=E.full((await t.get(U())).data()),bd=(await t.get(D('bags',uid))).data(),b=E.unpackBag(bd.v),r=E.ACT.draw(x,now());got=r.out;
        got.forEach(k=>b[k]=(b[k]||0)+1);t.update(U(),r.p);t.set(D('bags',uid),{v:E.packBag(b),n:r.p.pulls,f:bd.f});nu={...x,...r.p};nb=b;
      });u=nu;bag=nb;return got})),
    fuse:wrap((ks,set)=>bagWrite(b=>E.fuse(b,ks,set,now()))),
    progress:wrap(add=>act(x=>E.ACT.progress(x,now(),add))),
    quest:wrap(id=>act(x=>E.ACT.quest(x,now(),id))),
    week:wrap(week),
    claimSet:wrap(id=>act(x=>E.ACT.set(x,bag,id))),
    title:wrap(id=>act(x=>E.ACT.title(x,id))),
    board:wrap(async()=>{const q=await F.getDocs(F.query(F.collection(db,'ranks',String(E.weekNo(now())),'top'),F.orderBy('pts','desc'),F.limit(50)));return q.docs.map(d=>({id:d.id,me:d.id===uid,...d.data()}))}),
    star:wrap((k,ks)=>bagWrite(b=>E.starUp(b,k,ks))),
    sign:wrap(()=>act(x=>E.ACT.sign(x,now()))),
    stage:wrap((i,star)=>act(x=>E.ACT.stage(x,i,star))),
    night:wrap((won,coins)=>act(x=>E.ACT.night(x,now(),won,coins))),
    puzzle:wrap(coins=>act(x=>E.ACT.puzzle(x,now(),coins))),
    fav:wrap(async ks=>{await act(x=>E.ACT.fav(x,ks));shareGhost(true)}),
    teamPick:wrap(ct=>act(x=>E.ACT.teamPick(x,now(),ct))),
    team:wrap(n=>act(x=>E.ACT.team(x,now(),n),async(t,r)=>{if(!r.out)return;const d=D('teams',String(r.p.tw.week),'c',String(r.p.tw.ct)),o=await t.get(d);t.set(d,{pts:(o.exists()?o.data().pts:0)+r.out})})),
    /* 換週：看上週自己的縣市第幾名，領完獎再開始新的一週 */
    teamWeek:wrap(async()=>{const o=u.tw;if(o.ct<0||o.week===E.weekNo(now()))return null;const L=o.pts>=E.TEAM.min?await teams(o.week):[],rank=L.findIndex(x=>x.ct===o.ct);const coins=await act(x=>x.tw.week===o.week?E.ACT.teamWeek(x,now(),rank):{p:{},out:0});return o.pts?{rank,coins,ct:o.ct,pts:o.pts}:null}),
    teamBoard:wrap(()=>teams(E.weekNo(now()))),
    ghosts:wrap(async()=>{const q=await F.getDocs(F.query(F.collection(db,'ghosts'),F.orderBy('at','desc'),F.limit(20)));return q.docs.filter(d=>d.id!==uid).map(d=>ghost(d.id,d.data())).filter(g=>g.keys.length>=5)}),
    ghostOf:wrap(async nick=>{const n=await F.getDoc(D('nicknames',nick.toLowerCase()));if(!n.exists())throw Error('找不到這個暱稱');if(n.data().uid===uid)throw Error('這是你自己');const g=await F.getDoc(D('ghosts',n.data().uid));if(!g.exists())throw Error('他還沒有影子，請他上線一次');return ghost(g.id||n.data().uid,g.data())}),
    shareGhost:()=>shareGhost(false),
    level:wrap(()=>act(x=>E.ACT.level(x))),
    back:wrap(i=>act(x=>E.ACT.back(x,i))),
    quiz:wrap(n=>act(x=>E.ACT.quiz(x,now(),n))),
    quizBest:wrap(n=>act(x=>E.ACT.quizBest(x,n))),
    jobStart:wrap((s,j,h,ks)=>act(x=>E.ACT.jobStart(x,now(),s,j,h,ks))),
    jobEnd:wrap(s=>act(x=>E.ACT.jobEnd(x,now(),s))),
    jobStop:wrap(s=>act(x=>E.ACT.jobStop(x,s))),
    /* 全台魔王：自己的傷害和全台總傷害在同一個交易裡一起加 */
    boss:wrap(dmg=>act(x=>E.ACT.boss(x,now(),dmg),async(t,r)=>{const d=D('boss',String(r.p.bw.week)),o=await t.get(d);t.set(d,{d:(o.exists()?o.data().d:0)+r.out})})),
    bossTotal:wrap(async()=>{const o=await F.getDoc(D('boss',String(E.weekNo(now()))));return o.exists()?o.data().d:0}),
    bossClaim:wrap(async()=>{const o=await F.getDoc(D('boss',String(E.weekNo(now()))));return act(x=>E.ACT.bossClaim(x,now(),o.exists()?o.data().d:0))}),
    tea:wrap(()=>spend(null)),
    botWin:wrap(()=>act(x=>E.ACT.bot(x,now()))),
    practice:wrap(async()=>{await spend(null);return E.aiSession({kind:'ai',nick:u.nick,opp:'柑仔店老闆',keys:keys(),fav:favs()})}),
    match:wrap(async(onStatus,room='')=>{
      const my=++ticket;
      if(E.teaNow(u,now())<C.TEA_COST)throw Error('珍奶不夠了，整點會補滿 100 杯');
      if(u.lastMatch&&u.lastMatch!==u.settled){onStatus('正在結算上一場');await settle(u.lastMatch).catch(()=>{})}
      const host=room.startsWith('+'),code=room.replace('+','');
      const power=E.might(keys(),favs()),pile=E.makePile(keys(),favs()),put=()=>F.setDoc(D('queue',uid),{nick:u.nick,power,els:pile.els(),ti:u.ti,room:host?code:code?'j'+code:'',match:'',v:2,at:F.serverTimestamp()});
      onStatus(host?'等朋友加入':code?'正在找這個房間':'正在找對手');await put();const t0=now();
      /* 安全離開排隊：如果剛好被配到，就不離開 */
      const quit=()=>F.runTransaction(db,async t=>{const q=await t.get(D('queue',uid));if(q.exists()&&q.data().match)return false;t.delete(D('queue',uid));return true}).catch(()=>false);
      let hit=null,un=()=>{};const seen=new Promise(r=>{un=F.onSnapshot(D('queue',uid),s=>{if(s.exists()&&s.data().match){hit=s.data().match;r()}});stopWait=r});
      try{
        for(let i=0;;i++){
          if(my!==ticket){await F.deleteDoc(D('queue',uid)).catch(()=>{});return null}
          if(hit)break;
          const x=host?null:await tryPair(power,pile,code);if(x){await spend(x.id);return session(x.id,x.m,pile)}
          if(hit)break;
          if(code&&!host&&now()-t0>12000){await quit();throw Error('找不到這個房號，請朋友確認房間還開著')}
          if(!code&&now()-t0>C.BOT_WAIT*1000&&await quit()){ // 沒人在線上：改由電腦補位
            await spend(null);return E.aiSession({kind:'bot',nick:u.nick,opp:'補位阿伯（電腦）',keys:keys(),fav:favs(),lv:.3,finish:async win=>({coins:win===0?await act(x=>E.ACT.bot(x,now())):0,bot:true})})}
          if(i%5===4)await F.runTransaction(db,async t=>{const q=await t.get(D('queue',uid));if(q.exists()&&!q.data().match)t.update(D('queue',uid),{at:F.serverTimestamp()})}).catch(()=>{});
          await Promise.race([seen,wait(2500+E.rnd()*1500)]);
        }
        const m=(await F.getDoc(D('matches',hit))).data();await F.deleteDoc(D('queue',uid)).catch(()=>{});
        await spend(hit);return session(hit,m,pile);
      }finally{un()}
    }),
    cancel:async()=>{ticket++;stopWait&&stopWait()}
  };
};
})();
