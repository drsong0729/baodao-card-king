/* 備用卡面：圖片載入失敗時才會用到。屬性底色、一朵花磚、卡名第一個字 */
(function(){
const C={金:['#8a5a10','#e9b93f'],木:['#17553a','#6fb98a'],水:['#123f7e','#6ea6e4'],火:['#7c1426','#ec7a62'],土:['#5d3a20','#c99a66']};
function art(row){
  const[a,b]=C[row[4]]||C.金,f=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${[0,45,90,135,180,225,270,315].map(r=>`<path transform="rotate(${r})" d="M0-9C14-24 14-46 0-58C-14-46-14-24 0-9Z" fill="${b}" stroke="#f6ecd4" stroke-width="3"/>`).join('')}</g>`;
  return`<svg viewBox="0 0 300 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true" translate="no"><rect width="300" height="280" fill="${a}"/>${[[0,0],[300,0],[0,280],[300,280]].map(([x,y])=>f(x,y,1.1)).join('')}<circle cx="150" cy="140" r="84" fill="#fbf6e6" stroke="${b}" stroke-width="8"/><circle cx="150" cy="140" r="72" fill="none" stroke="${a}" stroke-width="2.500"/><text x="150" y="172" text-anchor="middle" font-size="92" fill="${a}" style="font-family:var(--fd,sans-serif)">${[...row[0]][0]}</text></svg>`}
window.ART={art};
})();
