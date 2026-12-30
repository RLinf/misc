/* 12-25: ranking poster (group chat: "做个上榜的宣传模板 … 在官网上可以让大家直接点击生成海报 … 就用这个车库"). Drawn in the browser on a canvas:
   poster/<ID>.jpg (that team's garage) + place, SR and score taken live from the board, so it always says what the table says.
   Uses the leaderboard script's M, S, E, W, NT, agg, done, TY, FL, BD, isFT, $. */
(()=>{
const V='1225a',PW=1800,PH=2400,QR='11111110000100010011001111111|10000010101010011001101000001|10111010000000101010001011101|10111010011010110001101011101|10111010101010110111001011101|10000010011101111011001000001|11111110101010101010101111111|00000000010011001101000000000|10101010011101111101100010010|11101000011000001000111001001|11011011011111001010111000111|10000101011011100111100100010|00101111011100101100011001011|10100000000011001000111001001|11010110000010101100010111011|01101001010101000111011101010|00011011100110100111111001011|01000000111000001000111001101|10000010000101000100001110011|01100100000010011110101001010|10010010011100001100111110000|00000000100011001001100010111|11111110001000101001101011011|10000010001011111100100011001|10111010100110101100111110011|10111010010011101101100010111|10111010110110100001000111001|10000010010000010111111110010|11111110110000101100101011011'.split('|'),URL_='ruabench.github.io/leaderboard';
const P={m:null,s:3,e:-1,r:null};   // r: the board ranked on (null = everyone)
const load=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
const cache={},img=s=>cache[s]||(cache[s]=load(s).catch(e=>{delete cache[s];throw e}));
const sys=()=>M.filter(m=>!m.cua);
function board(s,e,r,me){const es=e<0?E.map(x=>x.k):[E[e].k],ss=s<0?[0,1,2,3]:[s];
  return sys().filter(m=>!r||r.ms.includes(m)).map(m=>({m,x:agg(m,ss,es),i:M.indexOf(m)})).filter(o=>done(o.x)).sort((a,b)=>b.x[0]-a.x[0]||b.x[1]-a.x[1]||a.i-b.i)}   // same order as the table
const place=()=>{const L=board(P.s,P.e,P.r,P.m),j=L.findIndex(o=>o.m===P.m);return j<0?null:{p:j+1,x:L[j].x}};
const accent=m=>({OPENAI:'#ffffff',OPENAI63:'#9cc2f5',PI:'#ffffff',QWEN:'#8f8bff',DEEPSEEK:'#6f88ff',GLM:'#6f8bff',MINIMAX:'#ff5f66',ANTHROPIC:'#f08a66'})[m.id]||m.c;
async function paint(c){const m=P.m,R=place();if(!R)return null;
  const [bg,logo]=await Promise.all([img(`poster/${m.id}.jpg?v=${V}`),img('../media/brand/RUABench_logo_dark.svg'),...['900','700'].map(w=>document.fonts.load(`${w} 40px TW`))]);
  if(m!==P.m)return null;c.width=PW;c.height=PH;const g=c.getContext('2d'),X=110,RX=PW-110;g.drawImage(bg,0,0,PW,PH);
  let d=g.createLinearGradient(0,1430,0,PH);d.addColorStop(0,'rgba(0,0,0,0)');d.addColorStop(.42,'rgba(0,0,0,.72)');d.addColorStop(1,'rgba(0,0,0,.93)');g.fillStyle=d;g.fillRect(0,1430,PW,PH-1430);
  d=g.createLinearGradient(0,0,0,420);d.addColorStop(0,'rgba(0,0,0,.72)');d.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=d;g.fillRect(0,0,PW,420);
  const lw=600;g.drawImage(logo,X-6,96,lw,lw*592/2181);
  const T=(t,x,y,f,o={})=>{g.font=f;g.fillStyle=o.c||'#fff';g.textAlign=o.a||'left';g.letterSpacing=(o.ls||0)+'px';g.fillText(t,x,y);const w=g.measureText(t).width;g.letterSpacing='0px';return w};
  const fit=(t,max,size,st)=>{let z=size;do g.font=`${st} ${z}px TW, Arial, sans-serif`;while(g.measureText(t).width>max&&(z-=2)>40);return z};
  /* title: the model, as wide as the sheet */
  const nm=m.n.toUpperCase().replace('Π','π'),z=fit(nm,RX-X-10,250,'italic 900');T(nm,X-6,1860,`italic 900 ${z}px TW, Arial, sans-serif`);
  const sc=[P.s<0?'AVERAGE':S[P.s].n,P.e<0?`${NT} TASKS`:E[P.e].s,P.r?P.r.v.toUpperCase():''].filter(Boolean).join('   /   ');
  T(sc,X,1860-z*.74-46,'700 44px TW, Arial, sans-serif',{ls:7});
  g.fillStyle=accent(m);g.fillRect(X,1920,RX-X,5);
  /* place, SR, score, code */
  const pt='P'+R.p,pw=T(pt,X-10,2206,`italic 900 ${R.p>9?230:310}px TW, Arial, sans-serif`,{c:accent(m)});
  let x=X+Math.max(pw,330)+90;
  const st=[['SUCCESS RATE',R.x[0].toFixed(2)+'%'],['SCORE',R.x[1].toFixed(2)]],room=RX-232-56-x,wd=z=>{g.font=`900 ${z}px TW, Arial, sans-serif`;return Math.max(g.measureText(st[0][1]).width,300)+70+g.measureText(st[1][1]).width};
  let vz=150;while(wd(vz)>room&&vz>80)vz-=2;   // both numbers always clear the code
  for(const [k,v] of st){T(k,x,2032,'700 34px TW, Arial, sans-serif',{ls:5});const w=T(v,x-4,2200,`900 ${vz}px TW, Arial, sans-serif`);D.dataset.gap=Math.round(RX-232-x-w);x+=Math.max(w,300)+70}
  const q=232,n=QR.length,u=q/(n+4),qx=RX-q,qy=1976;g.fillStyle='#fff';g.fillRect(qx,qy,q,q);g.fillStyle='#000';QR.forEach((r,j)=>[...r].forEach((b,i)=>{if(b==='1')g.fillRect(qx+(i+2)*u,qy+(j+2)*u,u+.4,u+.4)}));
  T(URL_,X,2310,'700 38px TW, Arial, sans-serif',{ls:2});T(new Date().toLocaleDateString('en-US',{year:'numeric',month:'short',day:'numeric'}).toUpperCase(),RX,2310,'700 38px TW, Arial, sans-serif',{a:'right',ls:2});
  return R}
const css=document.createElement('style');css.textContent=`
#pd{position:fixed;inset:0;margin:auto;width:min(94vw,1040px);max-height:94vh;padding:0;border:1px solid #3a3a46;border-radius:10px;background:#0d0d14;color:#fff;font-family:TW,Arial,sans-serif;overflow:auto}
#pd::backdrop{background:rgba(0,0,0,.78)}
#pd .pg{display:grid;grid-template-columns:auto minmax(260px,1fr);gap:28px;padding:22px}
#pd .pv{height:min(84vh,860px);aspect-ratio:3/4;background:#000;display:block;border-radius:4px;-webkit-touch-callout:default}
#pd .pc{display:flex;flex-direction:column;gap:16px}
#pd h2{font-weight:900;font-style:italic;font-size:30px;line-height:1}
#pd label{display:grid;gap:6px;font-weight:700;font-size:13px;letter-spacing:.08em}
#pd select{appearance:none;font:600 17px TW,Arial,sans-serif;color:#fff;background:#1b1b25 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23fff' stroke-width='2'/%3E%3C/svg%3E") right 14px center/12px no-repeat;border:1px solid #3a3a46;border-radius:6px;height:46px;padding:0 38px 0 14px;width:100%}
#pd button{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;height:52px;line-height:50px;border-radius:6px;font-weight:900;font-size:18px;letter-spacing:.04em}
#pd .dl{background:#e10600;margin-top:auto}#pd .dl:hover{background:#ff1a12}#pd .dl:disabled{opacity:.4;cursor:default}#pd .cl{border:1px solid #55555f}#pd .cl:hover{border-color:#fff}
#pd :is(button,select):focus-visible{outline:2px solid #fff;outline-offset:2px}
@media(max-width:760px){#pd .pg{grid-template-columns:1fr;gap:16px;padding:14px}#pd .pv{height:auto;width:100%}}
.card .mk{all:unset;cursor:pointer;display:inline-block;margin-top:1.1cqw;padding:.6cqw 1.2cqw;background:#e10600;font-weight:900;font-size:1.05cqw;letter-spacing:.05em}.card .mk:hover{background:#ff1a12}.card .mk:focus-visible{outline:2px solid #fff;outline-offset:2px}`;document.head.append(css);
const D=document.createElement('dialog');D.id='pd';D.setAttribute('aria-label','Ranking poster');
D.innerHTML=`<div class="pg"><img class="pv" alt="Poster preview"><div class="pc"><h2>POSTER</h2>
<label>SYSTEM<select data-k="m"></select></label><label>TIMING<select data-k="s"></select></label><label>EMBODIMENT<select data-k="e"></select></label><label>LEADERBOARD<select data-k="r"></select></label>
<button class="dl">Download</button><button class="cl">Close</button></div></div>`;document.body.append(D);
const q=s=>D.querySelector(s),sel=k=>q(`select[data-k="${k}"]`);let url='',job=0;
const RL=()=>BD&&!FL.includes(BD)?[...FL,BD]:FL;   // plus the ticked mix the table is showing: ranked as ticked, no name on the poster (user, 12-26)
const has=(m,e)=>(e<0?E:[E[e]]).every(x=>S.every((_,s)=>done(m.r[x.k][s])));
function form(){const o=(v,t,c,off)=>`<option value="${v}"${c?' selected':''}${off?' disabled':''}>${t}</option>`;
  sel('m').innerHTML=sys().map(m=>o(M.indexOf(m),m.n,m===P.m)).join('');
  sel('s').innerHTML=[3,2,1,0,-1].map(i=>o(i,i<0?'AVERAGE':S[i].n,i===P.s)).join('');
  sel('e').innerHTML=[-1,...E.keys()].map(i=>o(i,i<0?`ALL ${NT} TASKS`:E[i].s,i===P.e,!has(P.m,i))).join('');
  sel('r').innerHTML=o(-1,'All systems',!P.r)+RL().map((b,i)=>b.ms.includes(P.m)&&(b.ms.length>1||b===P.r)?o(i,b.v||'Selected',b===P.r):'').join('')}
async function show(){if(!has(P.m,P.e))P.e=[-1,...E.keys()].find(i=>has(P.m,i));form();const n=++job,c=document.createElement('canvas');q('.dl').disabled=true;
  try{const R=await paint(c);if(!R||n!==job)return;const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.94));if(n!==job)return;
    if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(b);q('.pv').src=url;q('.pv').alt=`P${R.p} ${P.m.n} ${R.x[0].toFixed(2)}% ${R.x[1].toFixed(2)}`;
    q('.dl').onclick=()=>{const a=document.createElement('a');a.href=url;a.download=`RUABench_P${R.p}_${P.m.n.replace(/[^\wπ.-]+/g,'-')}_${(P.s<0?'average':S[P.s].n.toLowerCase())}.jpg`;document.body.append(a);a.click();a.remove()};q('.dl').disabled=false}
  catch(e){console.error('poster',e)}}
D.onchange=ev=>{const k=ev.target.dataset.k,v=ev.target.value;if(k==='m'){P.m=M[+v];if(P.r&&!P.r.ms.includes(P.m))P.r=null}else if(k==='r')P.r=RL()[+v]||null;else P[k]=+v;show()};
q('.cl').onclick=()=>D.close();D.onclick=ev=>{if(ev.target===D)D.close()};D.addEventListener('keydown',ev=>{if(ev.key==='Escape')ev.stopPropagation()});
window.poster=m=>{P.s=si;P.e=isFT()?-1:ei;P.r=BD&&BD.ms.includes(m)&&BD.ms.length>1?BD:null;P.m=m;D.showModal();show()};
})();
