/* 試玩版後端：資料只存在這個瀏覽器，「配對」的對手由電腦扮演。 */
(function(){
const E=ENG,KEY='baodao-card-trial-v1';
let mem=null;
const read=()=>{try{const s=localStorage.getItem(KEY);if(s)mem=JSON.parse(s)}catch(e){}if(mem)mem.u=E.full({...JSON.parse(JSON.stringify(E.FRESH)),...mem.u});return mem};
const write=()=>{try{localStorage.setItem(KEY,JSON.stringify(mem))}catch(e){}};
const NAMES=['巷口阿伯','夜市小霸王','珍奶加倍甜','廟口老大','藍白拖飛俠','柑仔店老闆','騎樓貓奴','鹽酥雞大師','末班區間車','三缺一','半糖去冰','颱風天泛舟'];
const wait=ms=>new Promise(r=>setTimeout(r,ms)),now=()=>Date.now();
let cancelled=0;
const apply=r=>{Object.assign(mem.u,r.p);write();return r.out},bag=()=>mem?E.unpackBag(mem.bag):{},keys=()=>Object.keys(bag()).map(Number),favs=()=>E.favOf(mem.u,bag());
const pvpFinish=async win=>({coins:apply(E.ACT.settle(mem.u,win,false)),rank:true});
window.makeLocalBackend=()=>({
  mode:'trial',now,
  async init(){read();return mem?{signed:true,user:mem.u,bag:bag()}:{signed:false}},
  async signIn(){return{signed:true,user:null}},
  async claim(nick){
    if(NAMES.some(n=>n.toLowerCase()===nick.toLowerCase()))throw Error('這個暱稱已經有人用了，換一個吧');
    mem={u:E.full({...JSON.parse(JSON.stringify(E.FRESH)),nick,teaHour:E.hour(now())}),bag:''};write();return{user:mem.u,bag:{}}},
  user:()=>mem&&mem.u,bag,
  async signOut(){mem=null;try{localStorage.removeItem(KEY)}catch(e){}},
  async draw(){const got=apply(E.ACT.draw(mem.u,now())),b=bag();got.forEach(k=>b[k]=(b[k]||0)+1);mem.bag=E.packBag(b);write();return got},
  async fuse(ks,set){const r=E.fuse(bag(),ks,set,now());mem.bag=E.packBag(r.bag);write();return r.got},
  async progress(add){apply(E.ACT.progress(mem.u,now(),add))},
  async quest(id){return apply(E.ACT.quest(mem.u,now(),id))},
  async week(){return apply(E.ACT.week(mem.u,now()))},
  async claimSet(id){return apply(E.ACT.set(mem.u,bag(),id))},
  async title(id){apply(E.ACT.title(mem.u,id))},
  async board(){return null},
  async star(k,ks){const r=E.starUp(bag(),k,ks);mem.bag=E.packBag(r.bag);write();return r.got},
  async sign(){return apply(E.ACT.sign(mem.u,now()))},
  async stage(i,star){return apply(E.ACT.stage(mem.u,i,star))},
  async night(won,coins){return apply(E.ACT.night(mem.u,now(),won,coins))},
  async puzzle(coins){return apply(E.ACT.puzzle(mem.u,now(),coins))},
  async fav(ks){apply(E.ACT.fav(mem.u,ks))},
  async teamPick(ct){apply(E.ACT.teamPick(mem.u,now(),ct))},
  async team(n){return apply(E.ACT.team(mem.u,now(),n))},
  async teamWeek(){if(mem.u.tw.ct>=0&&mem.u.tw.week!==E.weekNo(now()))apply(E.ACT.teamWeek(mem.u,now(),9));return null},
  async teamBoard(){return null},
  /* 試玩版的影子由電腦產生，每天換一批 */
  async ghosts(){const k=keys(),d=E.dayNo(now());return[0,1,2,3,4,5].map(i=>{const v=E.foeOf(k).slice(0,40);return{id:'g'+i,nick:NAMES[(d+i*5)%NAMES.length]+'（電腦）',ti:'',nb:3+(d+i*3)%9,keys:v,pw:E.might(v)}})},
  async ghostOf(){throw Error('找朋友的影子要在正式版才能用')},
  async shareGhost(){},
  async level(){return apply(E.ACT.level(mem.u))},
  async back(i){apply(E.ACT.back(mem.u,i))},
  async quiz(n){return apply(E.ACT.quiz(mem.u,now(),n))},
  async quizBest(n){return apply(E.ACT.quizBest(mem.u,n))},
  async jobStart(s,j,h,ks){apply(E.ACT.jobStart(mem.u,now(),s,j,h,ks))},
  async jobEnd(s){return apply(E.ACT.jobEnd(mem.u,now(),s))},
  async jobStop(s){apply(E.ACT.jobStop(mem.u,s))},
  async boss(dmg){return apply(E.ACT.boss(mem.u,now(),dmg))},
  /* 試玩版的全台總傷害：其他人的份依這週過了多久估出來，再加上自己的 */
  async bossTotal(){const t=now(),w=E.weekNo(t),f=1-(E.weekEnd(t)-t)/6048e5;return Math.round(f*(380000+E.seeded(w)()*420000)/10)*10+(mem.u.bw.week===w?mem.u.bw.d:0)},
  async bossClaim(){return apply(E.ACT.bossClaim(mem.u,now(),await this.bossTotal()))},
  async tea(){apply(E.ACT.tea(mem.u,now()))},
  async botWin(){return apply(E.ACT.bot(mem.u,now()))},
  async practice(){apply(E.ACT.tea(mem.u,now()));return E.aiSession({kind:'ai',nick:mem.u.nick,opp:'柑仔店老闆',keys:keys(),fav:favs()})},
  async match(onStatus,room){
    if(room)throw Error('好友對戰要在正式版才能用');
    const my=++cancelled;onStatus('正在找對手');await wait(1400+E.rnd()*1600);if(my!==cancelled)return null;
    apply(E.ACT.tea(mem.u,now()));return E.aiSession({kind:'pvp',nick:mem.u.nick,opp:NAMES[E.rnd()*NAMES.length|0]+'（電腦）',keys:keys(),fav:favs(),lv:.3,finish:pvpFinish})},
  async cancel(){cancelled++}
});
})();
