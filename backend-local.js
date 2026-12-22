/* 試玩版後端：資料只存在這個瀏覽器，「配對」的對手由電腦扮演。 */
(function(){
const E=ENG,KEY='baodao-card-trial-v1';
let mem=null;
const read=()=>{try{const s=localStorage.getItem(KEY);if(s)mem=JSON.parse(s)}catch(e){}if(mem)mem.u={...JSON.parse(JSON.stringify(E.FRESH)),...mem.u};return mem};
const write=()=>{try{localStorage.setItem(KEY,JSON.stringify(mem))}catch(e){}};
const NAMES=['巷口阿伯','夜市小霸王','珍奶加倍甜','廟口老大','藍白拖飛俠','柑仔店老闆','騎樓貓奴','鹽酥雞大師','末班區間車','三缺一','半糖去冰','颱風天泛舟'];
const wait=ms=>new Promise(r=>setTimeout(r,ms)),now=()=>Date.now();
let cancelled=0;
const apply=r=>{Object.assign(mem.u,r.p);write();return r.out},bag=()=>mem?E.unpackBag(mem.bag):{},keys=()=>Object.keys(bag()).map(Number);
const pvpFinish=async win=>({coins:apply(E.ACT.settle(mem.u,win,false)),rank:true});
window.makeLocalBackend=()=>({
  mode:'trial',now,
  async init(){read();return mem?{signed:true,user:mem.u,bag:bag()}:{signed:false}},
  async signIn(){return{signed:true,user:null}},
  async claim(nick){
    if(NAMES.some(n=>n.toLowerCase()===nick.toLowerCase()))throw Error('這個暱稱已經有人用了，換一個吧');
    mem={u:{...JSON.parse(JSON.stringify(E.FRESH)),nick,teaHour:E.hour(now())},bag:''};write();return{user:mem.u,bag:{}}},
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
  async practice(){apply(E.ACT.tea(mem.u,now()));return E.aiSession('ai',mem.u.nick,'柑仔店老闆',keys(),async()=>({coins:0}))},
  async match(onStatus,room){
    if(room)throw Error('好友對戰要在正式版才能用');
    const my=++cancelled;onStatus('正在找對手');await wait(1400+E.rnd()*1600);if(my!==cancelled)return null;
    apply(E.ACT.tea(mem.u,now()));return E.aiSession('pvp',mem.u.nick,NAMES[E.rnd()*NAMES.length|0]+'（電腦）',keys(),pvpFinish)},
  async cancel(){cancelled++}
});
})();
