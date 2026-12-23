// Shared pieces and the sample restaurant. All people and businesses are made up.
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 256 256" aria-hidden="true">${ICONS[n]||(console.error('icon',n),'')}</svg>`;
const mark=`<svg class="mark" viewBox="0 0 34 34" aria-hidden="true" fill="currentColor"><rect x="2" y="2" width="14" height="14" rx="5"/><rect x="18" y="2" width="14" height="14" rx="5" opacity=".45"/><rect x="2" y="18" width="14" height="14" rx="5" opacity=".45"/><circle cx="25" cy="25" r="7"/></svg>`;
const at=o=>(o.go?` data-go="${o.go}"`:'')+(o.toast?` data-toast="${o.toast}"`:'');
const btn=(l,o={})=>`<button type="button" class="btn ${o.k||''}"${at(o)}${o.off?' disabled':''}>${o.i?ic(o.i):''}${l}</button>`;
const icb=(i,l,o={})=>`<button type="button" class="icb ${o.k||''}" aria-label="${l}"${at(o)}>${ic(i)}</button>`;
const pill=(t,k='',i)=>`<span class="pill ${k}">${i?ic(i):''}${t}</span>`;
const til=(i,k='')=>`<span class="til ${k}">${ic(i)}</span>`;
const note=(b,t,k='',i='warning')=>`<div class="note ${k}">${ic(i)}<div><b>${b}</b>${t||''}</div></div>`;
const fld=(l,v='',o={})=>`<label class="fld ${o.bad?'bad':''}">${l}${o.sel?`<select>${o.sel.map(x=>`<option${x===v?' selected':''}>${x}</option>`).join('')}</select>`:o.area?`<textarea rows="${o.area}" placeholder="${o.ph||''}">${v}</textarea>`:`<input type="${o.type||'text'}" value="${v}" placeholder="${o.ph||''}" ${o.ac?`autocomplete="${o.ac}"`:''} ${o.im?`inputmode="${o.im}"`:''}>`}${o.h?`<small>${o.h}</small>`:''}</label>`;
const seg=(a,on=0,l='Choose')=>`<div class="seg" role="group" aria-label="${l}">${a.map((x,i)=>{const[t,g]=[].concat(x);return`<button type="button" aria-pressed="${i===on}" ${g?`data-go="${g}"`:'data-pick'}>${t}</button>`}).join('')}</div>`;
const opts=(a,on=0)=>`<div class="stk s" role="group">${a.map((x,i)=>`<button type="button" class="opt" data-pick aria-pressed="${i===on}"><span class="rad"></span><span class="gr">${x[2]?`<span class="row">${x[2]}<span class="gr"><b class="b">${x[0]}</b><br><span class="mu sm">${x[1]}</span></span></span>`:`<b class="b">${x[0]}</b>${x[1]?`<br><span class="mu sm">${x[1]}</span>`:''}`}</span></button>`).join('')}</div>`;
const swi=(l,on)=>`<button type="button" class="swi" data-sw aria-pressed="${!!on}" aria-label="${l}"></button>`;
const li=(a,t,s,e='',o={})=>`<${o.go||o.toast?'button type="button"':'div'}${at(o)}>${a}<span class="gr"><b class="b">${t}</b>${s?`<br><span class="mu sm">${s}</span>`:''}</span>${e}${o.go?ic('caret-right','mu'):''}</${o.go||o.toast?'button':'div'}>`;
const lst=(...a)=>`<div class="card p0 lst">${a.join('')}</div>`;
const emp=(i,h,p,b='')=>`<div class="card emp">${til(i)}<h3>${h}</h3><p class="mu">${p}</p>${b}</div>`;
const skel=(n=5,h=74)=>`<div class="stk" role="status" aria-label="Loading">${'x'.repeat(n).split('').map((_,i)=>`<div class="sk" style="height:${i?h:h*1.8}px;border-radius:18px"></div>`).join('')}</div>`;

const AREA={f:'Front of house',k:'Kitchen',ba:'Bar'};
const P={alex:['Alex Rivera','f'],priya:['Priya Nair','k'],jin:['Jin Park','k'],sam:['Sam Torres','ba'],ari:['Ari Novak','ba'],maya:['Maya Lin','f'],leo:['Leo Costa','f'],zoe:['Zoe Marsh','f']};
const nm=p=>P[p][0],first=p=>P[p][0].split(' ')[0];
const av=(p,c='')=>`<span class="av ${P[p][1]} ${c}" aria-hidden="true">${P[p][0].split(' ').map(x=>x[0]).join('')}</span>`;
const DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],TODAY=4,NOW=17+20/60;
// person, day, start, finish, break minutes, warning
const SH=[['alex',0,10,18,30],['alex',2,10,18,30],['alex',4,14,22,30],['alex',5,14,22,30],
['priya',0,14,22,30],['priya',1,14,22,30],['priya',3,14,22,30],['priya',4,15,23,30],['priya',5,15,23,30],
['jin',1,10,18,30],['jin',2,10,18,30],['jin',4,10,18,30],['jin',5,10,18,30],['jin',6,10,17,30],
['sam',2,16,22,30],['sam',4,16,22,30],['sam',5,17,24,30],['sam',6,10,16,30,1],
['ari',3,16,22,30],['ari',4,18,24,30],['ari',5,16,22,30],
['maya',1,11,17,30],['maya',3,16,22,30],['maya',4,16,22,30],['maya',5,17,23,30],
['leo',0,16,22,30],['leo',3,16,22,30],['leo',4,18,23,30],['zoe',2,16,22,30],['zoe',4,17,22,30],['zoe',6,11,17,30]];
const hrs=s=>s[3]-s[2]-s[4]/60,tot=(f=()=>1)=>SH.filter(f).reduce((a,s)=>a+hrs(s),0);
const ti=(h,x)=>{const H=Math.floor(h%24),m=Math.round((h%1)*60);return(H%12||12)+(m?':'+String(m).padStart(2,'0'):'')+(x?'':(H<12?' am':' pm'))};
const rg=(a,b)=>`${ti(a,(a<12)===(b<12))} – ${ti(b)}`;
const day=(d,n)=>`<span class="day">${d}<b>${n}</b></span>`;

const S=[];const scr=(id,g,t,why,o)=>S.push({id,g,t,why,dev:'phone',...o});
const TB=(a,on)=>`<nav class="tabs" aria-label="Main">${a.map(([n,i,g])=>`<button type="button" data-go="${g}"${n===on?' aria-current="page"':''}>${ic(i)}${n}</button>`).join('')}</nav>`;
const staff=(body,o={})=>`<div class="st"><header class="hd">${o.back?icb('caret-left','Back',{go:o.back}):''}<h2>${o.title||''}</h2>${o.act||''}</header><main class="bd">${body}</main>${o.foot?`<div class="fo">${o.foot}</div>`:''}${o.tab?TB([['Shifts','calendar-dots','s-home'],['Clock','clock','s-clock'],['Leave','umbrella','s-leave'],['Me','user','s-me']],o.tab):''}</div>`;
const NAV=[['Today','house','m-today'],['Roster','calendar-dots','m-roster'],['Hours','clock','m-hours',2],['Leave','umbrella','m-leave',2],['People','users','m-people'],['Reports','chart-bar','m-reports'],['Settings','gear','o-settings']];
const desk=(body,o={})=>`<div class="dk"><aside class="sb"><div class="lg"><span style="color:var(--pr)">${mark}</span>Mise</div><button type="button" class="ven" data-go="a-venue">${ic('storefront')}<span class="gr">Harbour Kitchen</span></button>${NAV.map(([n,i,g,c])=>`<button type="button" data-go="${g}"${n===o.nav?' aria-current="page"':''}>${ic(i)}${n}${c?`<span class="cnt">${c}</span>`:''}</button>`).join('')}<button type="button" class="me" data-go="m-more">${o.nav==='Settings'||o.title==='Your venues'?'<span class="av f xs">RQ</span><span>Robin Quinn</span>':av('alex','xs')+'<span>Alex Rivera</span>'}</button></aside>
<div class="mtop"><button type="button" class="v" data-go="a-venue"><span style="color:var(--pr)">${mark}</span>Harbour Kitchen</button>${icb('bell','Updates',{k:'dot',go:'m-updates'})}</div>
<main class="mn"><div class="th">${o.back?icb('caret-left','Back',{go:o.back}):''}<div class="ti"><h2>${o.title}</h2>${o.sub?`<p>${o.sub}</p>`:''}</div>${o.act||''}</div>${body}</main>
${TB([['Today','house','m-today'],['Roster','calendar-dots','m-roster'],['Hours','clock','m-hours'],['Leave','umbrella','m-leave'],['More','list-checks','m-more']],['Today','Roster','Hours','Leave'].includes(o.nav)?o.nav:'More')}</div>${o.over||''}`;
const drawer=(t,b,f,back)=>`<button type="button" class="scrim" aria-label="Close" data-go="${back}"></button><section class="drw" role="dialog" aria-label="${t}"><div class="dh"><h2>${t}</h2>${icb('x','Close',{go:back})}</div><div class="db">${b}</div><div class="df">${f}</div></section>`;
const dialog=(t,b,back)=>`<button type="button" class="scrim" aria-label="Close" data-go="${back}"></button><section class="dlg" role="dialog" aria-label="${t}"><div class="stk"><h2 style="font-size:21px">${t}</h2>${b}</div></section>`;
