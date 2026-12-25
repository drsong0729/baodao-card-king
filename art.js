/* 備用卡面：圖片載入失敗時才會用到。夜空、一輪月亮、卡名第一個字 */
(function(){
const C={金:['#2a2358','#b8863a'],木:['#0f2c44','#2f9a74'],水:['#0d1c56','#3f8fd8'],火:['#2c1550','#d9566a'],土:['#231f46','#b07a5c']};
function art(row){
  const[a,b]=C[row[4]]||C.金,id='bg'+(row[4]||'').charCodeAt(0);
  return`<svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" translate="no"><defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".8" stop-color="${b}"/></linearGradient></defs><rect width="300" height="300" fill="url(#${id})"/><circle cx="150" cy="122" r="86" fill="#fff6dc"/><path d="M0 214Q60 176 120 204T240 192 300 206V300H0Z" fill="${a}"/><text x="150" y="156" text-anchor="middle" font-size="96" font-weight="900" fill="${a}" style="font-family:var(--fd,sans-serif)">${[...row[0]][0]}</text></svg>`}
window.ART={art};
})();
