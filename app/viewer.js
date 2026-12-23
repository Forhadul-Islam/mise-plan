const $=s=>document.querySelector(s),hist=[];let cur,state,width='desk',view='screen',pin=0,tt;
const by=id=>S.find(s=>s.id===id);
const say=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2600)};
function list(){$('.vs').innerHTML=[...new Set(S.map(s=>s.g))].map(g=>`<h2>${g}</h2>`+S.filter(s=>s.g===g).map(s=>`<button type="button" data-go="${s.id}"${view==='screen'&&s.id===cur?' aria-current="page"':''}>${s.t}</button>`).join('')).join('')}
function go(x,o={}){const[id,st]=decodeURIComponent(x).split('@'),s=by(id);if(!s){console.error('missing screen',x);return}
 if(cur&&!o.back&&view==='screen')hist.push(cur+'@'+state);
 cur=id;state=s.st[st]?st:Object.keys(s.st)[0];view='screen';pin=0;draw(o)}
function draw(o={}){
 document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===view));list();
 const m=$('.vm');
 if(view==='all')m.innerHTML=gallery();else if(view==='style')m.innerHTML=styles();
 else{const s=by(cur),keys=Object.keys(s.st),d=s.dev==='desk'&&(width==='phone'||(s.phone&&!o.keep))?'phone':s.dev;
  m.innerHTML=`<div class="vh"><div class="t"><h1>${s.t}</h1><p>${s.why}</p></div>${keys.length>1?`<div class="sw" role="group" aria-label="State">${keys.map(k=>`<button type="button" data-st="${k}" aria-pressed="${k===state}">${k}</button>`).join('')}</div>`:''}${s.dev==='desk'?`<div class="sw" role="group" aria-label="Screen size"><button type="button" data-w="desk" aria-pressed="${d==='desk'}">Computer</button><button type="button" data-w="phone" aria-pressed="${d==='phone'}">Phone</button></div>`:''}</div><div class="dev ${d}"><div class="scr">${s.st[state]()}</div></div>${s.note?`<p class="nt"><b>Rule behind this screen.</b> ${s.note}</p>`:''}`;
  history.replaceState(null,'','#'+encodeURIComponent(cur+'@'+state))}
 if(!o.keep)m.scrollTop=0;$('.vs [aria-current]')?.scrollIntoView({block:'nearest'})}
const box=(s,k)=>{const z=s.dev==='phone'||s.phone?[390,760,.5]:s.dev==='tab'?[1040,690,.34]:[1180,760,.34];return`<div class="th0"><div class="bx" style="width:${z[0]*z[2]}px;height:${z[1]*z[2]}px"><div class="in" inert style="width:${z[0]}px;height:${z[1]}px;transform:scale(${z[2]})"><div class="scr">${s.st[k]()}</div></div></div><button type="button" data-go="${s.id}@${k}">${s.t}</button></div>`};
const gallery=()=>`<div class="gal"><div class="vh"><div class="t"><h1>Every screen</h1><p>${S.length} screens with ${S.reduce((a,s)=>a+Object.keys(s.st).length,0)} states in total. Choose one to open it.</p></div></div>${[...new Set(S.map(s=>s.g))].map(g=>`<h2>${g}</h2><div class="gs">${S.filter(s=>s.g===g).map(s=>box(s,Object.keys(s.st)[0])).join('')}</div>`).join('')}</div>`;
const styles=()=>`<div class="vh"><div class="t"><h1>Style guide</h1><p>The parts every screen is built from. Colours live in one file, so a change happens everywhere at once.</p></div></div><div class="scr" style="height:auto;background:none;overflow:visible"><div class="sty">
<div class="card stk"><h3>Colours</h3><div class="sw0">${[['Page','bg','tx'],['Card','sf','tx'],['Main green','pr','on'],['Soft green','so','st'],['Front of house','fb','ft'],['Kitchen','kb','kt'],['Bar','bb','bt'],['Check this','wb','wt'],['Problem','xb','xt']].map(c=>`<div style="background:var(--${c[1]});color:var(--${c[2]})">${c[0]}</div>`).join('')}</div><p class="mu sm">Colour never carries meaning alone. There is always a word or an icon with it.</p></div>
<div class="card stk"><h3>Type</h3><p style="font-size:46px;font-weight:700;letter-spacing:-.05em;line-height:1.1">4:00 pm – 10:00 pm</p><h2>Screen title, 25 px</h2><h3>Section title, 17 px</h3><p>Body text is Inter at 15 px, with numbers that line up in columns.</p></div>
<div class="card stk"><h3>Buttons</h3><div class="row wrapx">${btn('Main action')}${btn('Second choice',{k:'sec'})}${btn('Helpful extra',{k:'soft'})}${btn('Quiet',{k:'gho'})}${btn('Remove',{k:'dan'})}${btn('Not ready',{off:1})}</div><p class="mu sm">One main action on each screen. Every target is at least 44 px tall.</p></div>
<div class="g2"><div class="card stk"><h3>Messages</h3>${note('Check this','Explains the issue and what to do.')}${note('All good','Confirms something finished.','i','check')}${note('That didn’t work','Says how to fix it.','e')}</div><div class="card stk"><h3>Labels and choices</h3><div class="row wrapx">${pill('Approved','ok','check')}${pill('Waiting','wa')}${pill('Closed','er')}${pill('Front','f')}${pill('Kitchen','k')}${pill('Bar','ba')}</div>${seg(['Week','Day'],0)}${fld('A field','Harbour Kitchen',{h:'Help sits under the field'})}<div class="row">${swi('Example switch',1)}${swi('Example switch off')}</div></div></div></div></div>`;
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.view){view=d.view;draw()}else if(d.go){$('.vs').classList.remove('open');go(d.go)}
 else if(d.st){state=d.st;draw({keep:1})}else if(d.w){width=d.w;draw({keep:1})}
 else if(d.toast)say(d.toast);
 else if('pick'in d){b.parentElement.querySelectorAll('[data-pick]').forEach(x=>x.setAttribute('aria-pressed',x===b))}
 else if('sw'in d)b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
 else if(d.pin){pin=d.pin==='x'?Math.max(0,pin-1):pin+1;document.querySelectorAll('.dev .dots i').forEach((i,n)=>i.classList.toggle('on',n<pin));if(pin>3)setTimeout(()=>go('k-act'),180)}
 else if(b.id==='back'){const h=hist.pop();h?go(h,{back:1}):say('This is the first screen you opened')}
 else if(b.id==='menu')$('.vs').classList.toggle('open');
 else if(b.id==='theme'){const r=document.documentElement,k=r.dataset.theme!=='dark';r.dataset.theme=k?'dark':'light';b.textContent=k?'Light':'Dark'}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const s=$('.dev .scrim');s&&s.click()}});
const q=new URLSearchParams(location.search);if(q.get('theme')==='dark')$('#theme').click();if(q.get('w'))width=q.get('w');
go(location.hash.slice(1)||'m-today');if(q.get('view')){view=q.get('view');draw()}
