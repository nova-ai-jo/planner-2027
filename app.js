'use strict';
const ZK=['الصباح','المسا','النوم'];
const C=window.Core,$=s=>document.querySelector(s),Q=new URLSearchParams(location.search),DEMO=Q.has('demo'),SK=DEMO?'p2027-demo':'p2027';
const I={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>',week:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',goal:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',year:'<path d="M5 5h.01M12 5h.01M19 5h.01M5 12h.01M12 12h.01M19 12h.01M5 19h.01M12 19h.01M19 19h.01" stroke-width="4"/>',mic:'<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',ok:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',drop:'<path d="M12 3s7 7.5 7 12a7 7 0 0 1-14 0c0-4.5 7-12 7-12z"/>',moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',book:'<path d="M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14"/>',list:'<path d="m3 6 1.5 1.5L7 5M3 13l1.5 1.5L7 12M11 6h10M11 13h10M11 20h10M4 20h1"/>',mosque:'<path d="M4 21v-8h16v8M6 13c0-4 6-5 6-9 0 4 6 5 6 9M10 21v-3a2 2 0 0 1 4 0v3"/>',star:'<path d="m12 3 2.7 5.7 6.3.8-4.6 4.3 1.2 6.2-5.6-3-5.6 3 1.2-6.2L3 9.5l6.3-.8z"/>',heart:'<path d="M12 20S4 15 4 9.5A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.5C20 15 12 20 12 20z"/>',down:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',up:'<path d="M12 16V5M7 9l5-5 5 5M5 20h14"/>',chR:'<path d="m9 6 6 6-6 6"/>',chL:'<path d="m15 6-6 6 6 6"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CAT={me:['إلي','#8B4DFF'],work:['شغل','#22A6EE'],family:['عيلة','#F0338F'],health:['صحة','#12B886'],learn:['تعلّم','#F59F00'],money:['مصاري','#2F9E44'],faith:['عبادة','#0CA6A6'],friends:['أصحاب','#FF6B4A']};
const uid=()=>Math.random().toString(36).slice(2,9);
const now=()=>new Date(),today=()=>C.key(now());
let sel=today(),wkOff=0,yearView=2027;

const fresh=()=>({v:1,theme:'violet',city:'عمّان',days:{},tasks:[],events:[],goals:[],habit:'رياضة',wheel:{health:5,faith:5,family:5,work:5,money:5,learn:5,friends:5,me:5},people:['أمي','أبوي','صديق قديم']});
// بيانات مثال للتصوير، بمفتاح حفظ منفصل عن بيانات المستخدم
function demo(){
  const s=fresh(),t=now(),k=n=>C.key(C.addDays(t,n)),ws=C.weekStart(t),w=n=>C.key(C.addDays(ws,n));
  s.tasks=[['أبعت عرض السعر للعميل','work',false],['أدفع فاتورة الكهربا','money',true],['أشتري هدية لأمي','family',false],['أحجز موعد الأسنان','health',false]].map(([a,c,d])=>({id:uid(),title:a,cat:c,date:k(0),done:d}));
  s.events=[['جيم','health',null,[0,2,4],'07:00'],['اجتماع الفريق','work',w(1),null,'10:00'],['تسليم الموقع','work',w(3),null,'12:00'],['عشا مع الشباب','friends',w(4),null,'20:00'],['غدا العيلة','family',null,[5],'14:00'],['دورة إنجليزي','learn',null,[1,3],'18:00']].map(([a,c,d,r,h])=>({id:uid(),title:a,cat:c,date:d,repeat:r,time:h}));
  s.goals=[['أقرأ 12 كتاب','learn',12,3],['أمشي 300 يوم','health',300,74],['أوفّر كل شهر','money',12,5],['أسافر مع أهلي','family',1,0]].map(([a,c,tg,d])=>({id:uid(),title:a,cat:c,target:tg,n:d}));
  s.tasks.push(...[['2027-01-04','أجدّد رخصة السيارة','me'],['2027-01-19','أبدأ كورس التصوير','learn'],['2027-02-14','أجهّز ميزانية رمضان','money'],['2027-04-06','فحص سنوي','health'],['2027-06-22','أحجز سفرة العيلة','family'],['2027-09-08','أراجع أهداف السنة','me'],['2027-11-16','أجهّز عروض آخر السنة','work']].map(([d,a,c])=>({id:uid(),title:a,cat:c,date:d,done:false})));
  s.events.push(...[['2027-01-12','افتتاح المكتب','work'],['2027-03-24','عرس ابن عمي','family'],['2027-05-11','معرض الشركات','work'],['2027-07-07','سفر مع الشباب','friends'],['2027-08-18','دورة قيادة','learn'],['2027-10-13','فحص أسنان','health'],['2027-12-07','حفلة الفريق','work']].map(([d,a,c])=>({id:uid(),title:a,cat:c,date:d,repeat:null,time:'18:00'})));
  s.wheel={health:6,faith:7,family:8,work:9,money:5,learn:6,friends:4,me:3};
  for(let i=0;i<7;i++)s.days[k(-i)]={water:i?6+i%3:3,sleep:i?7:5.5,pages:i?18:14,habit:i!==3,pray:i?[1,1,1,1,1]:[1,1,0,0,0],people:{}};
  return s;
}
let S=null;
try{S=JSON.parse(localStorage.getItem(SK))}catch(e){}
if(DEMO&&!Q.has('keep'))S=demo();
S=Object.assign(fresh(),S&&S.v===1?S:{});
let warned=false;
function save(){try{localStorage.setItem(SK,JSON.stringify(S))}catch(e){if(!warned){warned=true;toast('المتصفح مانع الحفظ. نزّل نسخة قبل ما تسكّر')}}}
const peek=k=>S.days[k];
const day=(k=sel)=>S.days[k]||(S.days[k]={water:0,sleep:null,pages:0,habit:false,pray:[0,0,0,0,0],people:{}});
let tt;
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2800)}

// أرقام منقّطة 5×7
const F={0:'01110100011001110101110011000101110',1:'00100011000010000100001000010001110',2:'01110100010000100010001000100011111',3:'11111000100010000010000011000101110',4:'00010001100101010010111110001000010',5:'11111100001111000001000011000101110',6:'00110010001000011110100011000101110',7:'11111000010001000100010000100001000',8:'01110100011000101110100011000101110',9:'01110100011000101111000010001001100',':':'0010100'};
function dots(v,box=''){
  v=String(v);let x=0,o='';
  for(const c of v){const w=c===':'?1:5,m=F[c];for(let i=0;i<m.length;i++)o+=`<circle cx="${x+i%w+.5}" cy="${Math.floor(i/w)+.5}" r=".4"${m[i]==='1'?'':' class="o"'}/>`;x+=w+1}
  return`<svg class="dots" ${box} viewBox="0 0 ${x-1} 7" role="img" aria-label="${v}">${o}</svg>`;
}
const evOn=k=>C.eventsOn(S,k);
function score(k){
  const d=peek(k),t=S.tasks.filter(x=>x.date===k);
  if(!d&&!t.length)return 0;
  const q=d||{water:0,pray:[],pages:0,habit:false,sleep:null},p=[Math.min(1,q.water/8),q.pray.filter(Boolean).length/5,Math.min(1,q.pages/20),q.habit?1:0,q.sleep==null?0:Math.min(1,q.sleep/7)];
  if(t.length)p.push(t.filter(x=>x.done).length/t.length);
  return p.reduce((a,b)=>a+b,0)/p.length;
}
const dt=k=>{const d=C.fromKey(k);return`${C.DAYS[d.getDay()]} ${d.getDate()} ${C.MONTHS[d.getMonth()]}`};
const prev={};
function bar(id,v){v=Math.max(0,Math.min(1,v||0));const o=prev[id]??v;prev[id]=v;return`<div class="bar"><i data-v="${v}" style="transform:scaleX(${o})"></i></div>`}

const slw=v=>v==null?'ما سجّلت':v<6?'قليل':v<7?'ماشي الحال':v<=9?'ممتاز':'كثير';
function dialIn(v){
  const A=h=>Math.PI*(1-h/12);let o='';
  for(let i=0;i<=48;i++){const a=A(i/4),on=v!=null&&i/4<=v,l=i%4?112:104;o+=`<line x1="${160+Math.cos(a)*l}" y1="${160-Math.sin(a)*l}" x2="${160+Math.cos(a)*128}" y2="${160-Math.sin(a)*128}" stroke="#fff" stroke-width="${i%4?2.5:4}" stroke-linecap="round" opacity="${on?1:.28}"/>`}
  const a=A(v??0),t=v==null?'0:00':Math.floor(v)+':'+C.pad(Math.round(v%1*60));
  return o+`<circle cx="${160+Math.cos(a)*140}" cy="${160-Math.sin(a)*140}" r="13" fill="#fff" stroke="var(--a)" stroke-width="5"/>`+dots(t,'x="85" y="104" width="150" height="46"');
}
const check=(a,attr,on,label)=>`<button class="li ${on?'done':''}" data-a="${a}" ${attr} aria-pressed="${!!on}"><span class="ck">${ic('ok')}</span><span class="t">${label}</span></button>`;
const del=(a,attr,label)=>`<button class="x" data-a="${a}" ${attr} aria-label="احذف ${esc(label)}">${ic('x')}</button>`;

// كروت اليوم
const K={
hero(){
  const t=C.fromKey(today()),ny=new Date(2027,0,1),left=C.diffDays(t,ny),r=C.nextHijri(t,9,1),rd=r?C.diffDays(t,r):null,p=score(sel);
  const big=left>0?[left,left===1?'يوم ضايل على 2027':left===2?'يومين على 2027':left<=10?'أيام على 2027':'يوم على 2027']:t.getFullYear()===2027?[C.diffDays(ny,t)+1,'من 365 يوم بـ 2027']:[t.getDate(),C.MONTHS[t.getMonth()]];
  return['s7 hero',`<div class="heroin">${dots(big[0])}<div><div style="font-size:25px;font-weight:500">${big[1]}</div><div class="mut">${rd===0?'رمضان كريم':rd?`${rd} يوم على رمضان (متوقّع ${r.getDate()} ${C.MONTHS[r.getMonth()]})`:''}</div></div></div><div><div class="hd" style="margin-bottom:9px"><span>إنجاز يومك</span><b>${Math.round(p*100)}%</b></div>${bar('hero',p)}</div>`];
},
coach(){
  const l=C.coach(S,now()).slice(0,3).map(x=>{
    const q=s=>`«${esc(s)}»`;
    if(x.type==='clash')return[`${x.day===today()?'اليوم':dt(x.day)}: ${q(x.a)} و${q(x.b)} بوقت واحد تقريبًا.`,x.to&&['mv',`data-id="${x.id}" data-to="${x.to}"`,`انقل ${q(x.title)} للساعة ${x.to}`]];
    if(x.type==='late')return[x.n===1?`ضايل عليك من قبل: ${q(x.title)}.`:`ضايل عليك ${cnt(x.n,'','مهمتين','مهام','مهمة')} من قبل.`,['late','',x.n===1?'انقلها لليوم':'انقلهم لليوم']];
    if(x.type==='next')return[`الجاي اليوم: ${q(x.title)} الساعة ${x.time}${x.left<=90?`، بعد ${cnt(x.left,'دقيقة','دقيقتين','دقايق','دقيقة')}`:''}.`];
    if(x.type==='goal'&&x.left===1)return[`هدفك ${q(x.title)}. شو أول خطوة؟ حطها على يومك.`,['gday',`data-id="${x.id}"`,'حط خطوة ليومي']];
    if(x.type==='goal')return[`${x.behind?'متأخر شوي على':'عشان تحقق'} ${q(x.title)}: ضايل ${x.left}، يعني مرة كل ${x.every===1?'يوم':cnt(x.every,'يوم','يومين','أيام','يوم')} بـ 2027.`,['gday',`data-id="${x.id}"`,'حط خطوة ليومي']];
    return['نومك آخر 3 ليالي أقل من 6 ساعات. نام بكير الليلة.'];
  });
  return['s12 coach',`<div class="hd"><h2><img src="nova.svg" alt="" width="30" height="30">مساعد نوفا</h2><span class="mut">بيرتّب من اللي كتبته</span></div><div class="rows">${l.length?l.map(([t,b])=>`<div class="row cw"><p>${t}</p>${b?`<button class="btn" data-a="${b[0]}" ${b[1]}>${b[2]}</button>`:''}</div>`).join(''):'<p>اكتب فوق أول موعد أو هدف، وأنا بنبّهك إذا مواعيدك بتتعارض، وبقسّملك أهدافك على السنة.</p>'}</div>`];
},
pray(){
  const ts=C.prayers(C.fromKey(sel),S.city),d=peek(sel)?.pray||[0,0,0,0,0],n=now(),hm=C.pad(n.getHours())+':'+C.pad(n.getMinutes()),nx=sel===today()?ts.findIndex(x=>x[1]>hm):-1;
  return['s5',`<div class="hd"><h2>${ic('mosque')}الصلاة</h2><select data-ch="city" aria-label="المدينة">${Object.keys(C.CITIES).map(c=>`<option${c===S.city?' selected':''}>${c}</option>`).join('')}</select></div><div class="pr">${ts.map(([a,b],i)=>`<button data-a="pray" data-i="${i}" aria-pressed="${!!d[i]}" class="${d[i]?'done ':''}${i===nx?'nx':''}"><span>${a}</span><span class="ck">${ic('ok')}</span><b>${b}</b></button>`).join('')}</div><div class="zk"><b>الأذكار</b>${ZK.map((a,i)=>`<button data-a="zekr" data-i="${i}" aria-pressed="${!!peek(sel)?.zekr?.[i]}" class="${peek(sel)?.zekr?.[i]?'done':''}">${ic('ok')}${a}</button>`).join('')}</div><div class="mut">الأوقات محسوبة، والأذان الرسمي هو المرجع.</div>`];
},
tasks(){
  const l=S.tasks.filter(t=>t.date===sel||(!t.done&&t.date<sel&&sel===today())),e=evOn(sel);
  return['',`<div class="hd"><h2>${ic('list')}شو عليك</h2><span class="mut">${l.filter(t=>t.done).length} من ${l.length}</span></div><div class="rows">${e.map(x=>`<div class="row"><button class="li" data-a="ev" data-id="${x.id}" data-k="${sel}"><span class="pill" dir="ltr">${x.time}</span><span class="t">${esc(x.title)}</span></button></div>`).join('')}${l.map(t=>`<div class="row">${check('task',`data-id="${t.id}"`,t.done,esc(t.title)+(t.date<sel?' <span class="mut">(متأخرة)</span>':''))}${del('deltask',`data-id="${t.id}"`,t.title)}</div>`).join('')}${e.length+l.length?'':'<p class="emp">يومك فاضي. اكتب فوق أي إشي ببالك.</p>'}</div>`];
},
water(){
  const w=peek(sel)?.water||0,y=f=>118-104*Math.min(1,f/8);
  return['',`<h2>${ic('drop')}المي</h2><div class="water"><svg class="glass" viewBox="0 0 104 140" aria-hidden="true"><defs><clipPath id="gl"><path d="M10 10h84l-9 112q-1 8-9 8H28q-8 0-9-8z"/></clipPath></defs><g clip-path="url(#gl)"><rect width="104" height="140" fill="rgba(255,255,255,.1)"/><g class="w" data-y="${y(w)}" style="transform:translateY(${y(prev.water??w)}px)"><path class="wave" fill="#fff" d="M-10 8q15-9 30 0t30 0 30 0 30 0 30 0 30 0V150H-10z"/></g></g><path d="M10 10h84l-9 112q-1 8-9 8H28q-8 0-9-8z" fill="none" stroke="#fff" stroke-width="3"/></svg><div style="flex:1;display:grid;gap:11px"><div class="num">${dots(w)}<span class="mut">من 8 كاسات</span></div>${bar('wb',w/8)}<div class="acts"><button class="btn w" data-a="water" data-n="1">${ic('plus')}كاسة</button><button class="btn" data-a="water" data-n="-1" aria-label="نقّص كاسة">${ic('minus')}</button></div></div></div>`];
},
sleep(){
  const v=peek(sel)?.sleep??null;
  return['',`<div class="hd"><h2>${ic('moon')}النوم</h2><span class="pill" id="slw">${slw(v)}</span></div><svg class="dial" id="dial" viewBox="0 0 320 178" role="slider" tabindex="0" aria-label="ساعات النوم" aria-valuemin="0" aria-valuemax="12" aria-valuenow="${v??0}">${dialIn(v)}</svg><div class="mut">اسحب المؤشر على عدد ساعات نومك</div>`];
},
read(){
  const p=peek(sel)?.pages||0;
  return['',`<h2>${ic('book')}القراءة</h2><div class="step"><button class="round w" data-h="pages" data-n="1" aria-label="زيد صفحة">${ic('plus')}</button><div style="text-align:center"><div id="pgn">${dots(p)}</div><span class="mut">صفحة اليوم</span></div><button class="round" data-h="pages" data-n="-1" aria-label="نقّص صفحة">${ic('minus')}</button></div>${bar('pg',p/20)}<div class="mut">الهدف 20 صفحة. ضل كابس عشان يسرع.</div>`];
},
habit(){
  const ws=C.weekStart(C.fromKey(sel)),on=peek(sel)?.habit;let n=0;
  const h=C.DAYS.map((nm,i)=>{const k=C.key(C.addDays(ws,i)),g=peek(k)?.habit;if(g)n++;return`<div class="${g?'g ':''}${k===sel?'td':''}"><i></i>${nm.slice(2,5)}</div>`}).join('');
  return['',`<div class="hd"><h2>${ic('star')}عادة الأسبوع</h2><span class="mut">${n} من 7</span></div><input type="text" data-ch="habit" value="${esc(S.habit)}" maxlength="40" aria-label="اسم العادة"><div class="med">${h}</div><button class="btn ${on?'':'w'}" data-a="habit" aria-pressed="${!!on}">${on?ic('ok')+'عملتها':'عملتها اليوم'}</button>`];
},
people(){
  const d=peek(sel)?.people||{};
  return['',`<h2>${ic('heart')}اسأل عن اللي بتحبهم</h2><div class="rows">${S.people.map((p,i)=>`<div class="row">${check('person',`data-i="${i}"`,d[p],esc(p))}${del('delperson',`data-i="${i}"`,p)}</div>`).join('')}</div><button class="btn" data-a="addperson">${ic('plus')}ضيف شخص</button>`];
}};
const card=n=>{const[c,h]=K[n]();return`<section class="card ${c}" id="c-${n}">${h}</section>`};
// القيم الجديدة بتنحط بعد الرسم عشان تتحرّك من القديم
function settle(){requestAnimationFrame(()=>requestAnimationFrame(()=>{document.querySelectorAll('.bar i').forEach(e=>e.style.transform=`scaleX(${e.dataset.v})`);document.querySelectorAll('.glass .w').forEach(e=>e.style.transform=`translateY(${e.dataset.y}px)`);prev.water=peek(sel)?.water||0}))}
function up(...ns){
  save();
  for(const n of ns){
    const e=$('#c-'+n);if(!e)continue;
    const f=e.contains(document.activeElement)?{...document.activeElement.dataset}:null;
    e.outerHTML=card(n);
    if(f&&f.a){const q=[...$('#c-'+n).querySelectorAll(`[data-a="${f.a}"]`)].find(b=>b.dataset.i===f.i&&b.dataset.id===f.id&&b.dataset.n===f.n);if(q)q.focus({preventScroll:true})}
  }
  settle();
}

const EX=['دكتور الأسنان الثلاثاء الساعة 4','جيم كل أحد وثلاثاء الساعة 7 الصبح','أتصل بأمي بكرة','نفسي أقرأ 12 كتاب بـ2027'];
const DUMP=()=>`<form class="dump" id="dump"><button type="button" class="btn" data-a="mic" aria-label="احكي">${ic('mic')}<span class="lbl">احكي</span></button><textarea id="dt" aria-label="شو ببالك" placeholder="اكتب اللي ببالك"></textarea><button class="btn w">رتّبها</button></form><div class="chips">${EX.map(x=>`<button class="chip" data-a="ex">${x}</button>`).join('')}</div>`;
const pager=(a,cur,lbl,pv,nx)=>`<div class="seg"><button class="btn" data-a="${a}" data-n="-1" aria-label="${pv}">${ic('chR')}</button>${cur?'':`<button class="btn w" data-a="${a}" data-n="0">${lbl}</button>`}<button class="btn" data-a="${a}" data-n="1" aria-label="${nx}">${ic('chL')}</button></div>`;
const H0=5,HH=52;
const TIP={health:'امشي 20 دقيقة اليوم',faith:'اقرأ صفحتين قرآن اليوم',family:'تغدّى مع أهلك بدون موبايل',work:'خلّص أهم مهمة قبل الظهر',money:'اكتب كل إشي صرفته اليوم',learn:'اقرأ 10 صفحات اليوم',friends:'ابعت لصاحب ما حكيت معه من زمان',me:'خذ نص ساعة إلك لحالك'};
const V={
today(){
  const t=sel===today(),h=now().getHours();
  return`<div class="top"><div><h1>${t?(h<12?'صباح الخير':'مسا الخير'):C.DAYS[C.fromKey(sel).getDay()]}</h1><p>${dt(sel)}</p></div>${pager('day',t,'اليوم','اليوم اللي قبل','اليوم اللي بعد')}</div>${DUMP()}<div class="grid">${Object.keys(K).map(card).join('')}</div>`;
},
week(){
  const ws=C.addDays(C.weekStart(now()),wkOff*7),we=C.addDays(ws,6),t=today(),m=now(),ks=C.DAYS.map((_,i)=>C.key(C.addDays(ws,i)));
  const col=k=>{
    const ev=evOn(k),by={};ev.forEach(e=>(by[e.time.slice(0,2)]??=[]).push(e));
    return`<div class="col ${k===t?'td':''}" data-a="slot" data-k="${k}">${ev.map(e=>{const[h,mi]=e.time.split(':').map(Number),g=by[e.time.slice(0,2)],w=100/g.length,y=Math.max(0,(h+mi/60-H0)*HH)+2;return`<button class="ev" data-a="ev" data-id="${e.id}" data-k="${k}" style="--c:${(CAT[e.cat]||CAT.me)[1]};top:${y}px;${g.length>1?`width:calc(${w}% - 4px);inset-inline:calc(${w*g.indexOf(e)}% + 2px) auto`:''}">${esc(e.title)}<small>${e.time}</small></button>`}).join('')}${k===t&&m.getHours()>=H0?`<div class="now" style="top:${(m.getHours()+m.getMinutes()/60-H0)*HH}px"></div>`:''}</div>`;
  };
  return`<div class="top"><div><h1>أسبوعي</h1><p>${ws.getDate()} ${C.MONTHS[ws.getMonth()]} لـ ${we.getDate()} ${C.MONTHS[we.getMonth()]}</p></div>${pager('wk',!wkOff,'هالأسبوع','الأسبوع اللي قبل','الأسبوع الجاي')}</div>${DUMP()}<div class="wk"><div class="wkin"><div class="wh"></div>${ks.map((k,i)=>`<div class="wh ${k===t?'td':''}">${C.DAYS[i]}<b>${C.fromKey(k).getDate()}</b></div>`).join('')}<div class="hrs">${[...Array(24-H0)].map((_,i)=>`<div>${H0+i}:00</div>`).join('')}</div>${ks.map(col).join('')}</div></div><p class="mut" style="margin-top:12px">اكبس على أي ساعة عشان تضيف، وعلى الموعد عشان تعدّله.</p>`;
},
goals(){
  const w=S.wheel,low=Object.keys(w).sort((a,b)=>w[a]-w[b])[0];
  return`<div class="top"><div><h1>عجلة حياتك بـ 2027</h1><p>اكبس على العجلة وقيّم كل جانب من 1 لـ 10</p></div></div><div class="grid"><section class="card s7">${wheel()}</section><section class="card s5"><div><span class="mut">ركّز هالأسبوع على</span><h1>${CAT[low][0]}</h1><p>${TIP[low]}</p></div><button class="btn w" data-a="tip" data-k="${low}">${ic('plus')}ضيفها ليومي</button><div class="areas rows">${Object.keys(w).map(k=>`<div class="row"><div class="li"><span class="t">${CAT[k][0]}</span></div><button class="round" data-a="wh" data-k="${k}" data-n="-1" aria-label="نقّص ${CAT[k][0]}">${ic('minus')}</button><b style="min-width:26px;text-align:center">${w[k]}</b><button class="round" data-a="wh" data-k="${k}" data-n="1" aria-label="زيد ${CAT[k][0]}">${ic('plus')}</button></div>`).join('')}</div></section><section class="card s12"><div class="hd"><h2>${ic('goal')}أهدافي</h2><button class="btn" data-a="addgoal">${ic('plus')}هدف جديد</button></div><div>${S.goals.map(g=>`<div class="goal"><div class="hd"><span style="font-size:19px">${esc(g.title)} <span class="mut">${(CAT[g.cat]||CAT.me)[0]}</span></span>${del('delgoal',`data-id="${g.id}"`,g.title)}</div><div class="row"><button class="round w" data-a="gn" data-id="${g.id}" data-n="1" aria-label="تقدّمت">${ic('plus')}</button><div style="flex:1">${bar('g'+g.id,g.n/g.target)}</div><b dir="ltr" style="min-width:78px;text-align:center">${g.n} / ${g.target}</b><button class="round" data-a="gn" data-id="${g.id}" data-n="-1" aria-label="تراجع">${ic('minus')}</button></div></div>`).join('')||'<p class="emp">لسا ما حطيت أهداف. اكتب بصفحة اليوم: «نفسي أقرأ 12 كتاب بـ2027».</p>'}</div></section></div>`;
},
year(){
  const t=today(),HD={'1-1':'رأس السنة','5-1':'عيد العمال','5-25':'عيد الاستقلال','12-25':'عيد الميلاد'};let done=0;
  const ms=C.MONTHS.map((name,m)=>{
    const n=new Date(yearView,m+1,0).getDate();let c='<span></span>'.repeat(new Date(yearView,m,1).getDay());
    for(let i=1;i<=n;i++){
      const d=new Date(yearView,m,i),k=C.key(d),h=C.hijri(d),p=score(k),r=h.m===9,mk=S.events.some(e=>e.date===k)||S.tasks.some(x=>x.date===k&&!x.done);if(p>.5)done++;
      const note=HD[(m+1)+'-'+i]||(h.m===10&&h.d<=3?'عيد الفطر (متوقّع)':h.m===12&&h.d>=10&&h.d<=13?'عيد الأضحى (متوقّع)':''),tip=[note||(r?'رمضان (متوقّع)':''),mk?'عليه موعد أو مهمة':''].filter(Boolean).join('، ');
      c+=`<button data-a="goto" data-k="${k}" title="${tip}" aria-label="${i} ${name} ${tip}" class="${p>.05?'f ':note?'h ':r?'r ':''}${k===t?'td ':''}${mk?'mk':''}" style="--p:${p.toFixed(2)}">${i}</button>`;
    }
    return`<div class="mo"><h3>${name}</h3><div class="md">${c}</div></div>`;
  }).join('');
  return`<div class="top"><div><h1>سنتك بنقاط</h1><p>${done?`${done} يوم فوق نص الإنجاز`:'كل يوم بتعبّيه بتضوي نقطته'}</p></div><div class="seg">${[2026,2027].map(y=>`<button class="btn ${y===yearView?'w':''}" data-a="yr" data-n="${y}">${y}</button>`).join('')}</div></div>${S.goals.length?`<div class="yg">${S.goals.map(g=>`<button data-a="tab" data-k="goals"><span>${esc(g.title)}</span><b dir="ltr">${g.n} / ${g.target}</b><i><u style="width:${Math.min(100,g.n/g.target*100)}%"></u></i></button>`).join('')}</div>`:''}<div class="lg"><span><i style="background:#fff"></i>إنجازك</span><span><i class="mki"></i>موعد أو مهمة</span><span><i style="box-shadow:inset 0 0 0 2px var(--hi)"></i>رمضان (متوقّع)</span><span><i style="background:var(--hi)"></i>عطل وأعياد</span></div><div class="yr">${ms}</div>`;
}};
function wheel(){
  const ks=Object.keys(S.wheel),n=ks.length;let o='';
  ks.forEach((k,i)=>{
    const a0=i/n*2*Math.PI-Math.PI/2,a1=(i+1)/n*2*Math.PI-Math.PI/2,am=(a0+a1)/2,v=S.wheel[k]/10,P=a=>`${(200+150*Math.cos(a)).toFixed(1)} ${(200+150*Math.sin(a)).toFixed(1)}`,d=`M200 200L${P(a0+.02)}A150 150 0 0 1 ${P(a1-.02)}Z`;
    o+=`<path d="${d}" fill="rgba(255,255,255,.1)"/><path class="v" d="${d}" fill="#fff" opacity="${(.45+.55*v).toFixed(2)}" style="transform-origin:200px 200px;transform:scale(${v})"/><path class="sl" data-w="${k}" d="${d}" fill="transparent"/><text x="${200+176*Math.cos(am)}" y="${205+176*Math.sin(am)}" text-anchor="middle" fill="#fff" font-size="16" font-weight="500">${CAT[k][0]}</text>`;
  });
  const avg=Math.round(ks.reduce((s,k)=>s+S.wheel[k],0)/n*10);
  return`<svg class="wheel" id="wheel" viewBox="0 0 400 400" role="img" aria-label="عجلة الحياة، المجموع ${avg} من 100">${o}<circle cx="200" cy="200" r="40" fill="var(--mid)" stroke="#fff" stroke-width="2"/>${dots(avg,'x="174" y="180" width="52" height="40"')}</svg>`;
}
function setW(k,v){
  const o=S.wheel[k];v=S.wheel[k]=Math.max(1,Math.min(10,v));save();
  const y=scrollY;draw();scrollTo(0,y);
  const el=document.querySelectorAll('.wheel .v')[Object.keys(S.wheel).indexOf(k)];
  if(el&&!matchMedia('(prefers-reduced-motion:reduce)').matches)el.animate([{transform:`scale(${o/10})`},{transform:`scale(${v/10})`}],{duration:450,easing:'cubic-bezier(.3,1.4,.5,1)'});
}

const TABS=[['today','اليوم','sun'],['week','أسبوعي','week'],['goals','أهدافي','goal'],['year','سنتي','year']];
let view=Object.hasOwn(V,location.hash.slice(1))?location.hash.slice(1):'today';
function nav(){
  $('#nav').innerHTML=`<div class="logo"><img src="nova.svg" alt=""><span>مخطط نوفا<small>2027</small></span></div>${TABS.map(([k,n,i])=>`<button class="nb ${k===view?'on':''}" data-a="tab" data-k="${k}" ${k===view?'aria-current="page"':''}>${ic(i)}<span>${n}</span></button>`).join('')}<div class="sp"></div><div class="themes">${[['violet','#8B4DFF','بنفسجي'],['rose','#f0338f','زهري'],['green','#12b886','أخضر'],['blue','#2f7bff','أزرق']].map(([k,c,n])=>`<button data-a="theme" data-k="${k}" style="background:${c}" class="${S.theme===k?'on':''}" aria-label="لون ${n}"></button>`).join('')}</div><button class="nb mini" data-a="exp">${ic('down')}نزّل نسخة</button><button class="nb mini" data-a="imp">${ic('up')}رجّع نسخة</button>`;
}
function draw(){
  document.documentElement.dataset.theme=S.theme;prev.water=undefined;nav();
  $('#main').innerHTML=`<div class="bm"><img src="nova.svg" alt="" width="26" height="26"><b>مخطط نوفا</b><span>2027</span></div>`+V[view]()+`<div class="ft"><div class="fb"><button class="btn" data-a="exp">${ic('down')}نزّل نسخة</button><button class="btn" data-a="imp">${ic('up')}رجّع نسخة</button></div>بياناتك محفوظة على جهازك بس. من <a href="https://www.instagram.com/nova_ai_jo/" target="_blank" rel="noopener">Nova AI</a></div>`;
  settle();
}
function go(v){view=v;history.replaceState(null,'','#'+v);draw();scrollTo(0,0)}

const cnt=(n,one,two,few,many)=>n===1?one:n===2?two:n<=10?`${n} ${few}`:`${n} ${many}`;
function addDump(txt){
  const r=C.parse(txt,now());if(!r.length)return toast('اكتب إشي أول');
  let e=0,t=0,g=0,f=null;
  const seen=new Set(S.events.map(x=>x.id));
  for(const x of r){
    const b={id:uid(),title:x.title,cat:x.cat};
    if(x.type==='goal'){S.goals.push({...b,target:x.target,n:0});g++}
    else if(x.type==='event'){S.events.push({...b,date:x.date,repeat:x.repeat,time:x.time});e++;f=f||x}
    else{S.tasks.push({...b,date:x.date,done:false});t++}
  }
  if(f&&f.date&&view==='week')wkOff=Math.round(C.diffDays(C.weekStart(now()),C.weekStart(C.fromKey(f.date)))/7);
  save();draw();
  // الموعد الجديد بيطلع قدّام العين لحاله
  if(f&&view==='week'){const id=S.events.find(x=>x.title===f.title&&x.time===f.time&&x.date===f.date&&!seen.has(x.id))?.id,el=id&&$(`.ev[data-id="${id}"]`);if(el)el.scrollIntoView({block:'center',behavior:'smooth'})}
  const o=r[0],cl=C.coach(S,now()).find(x=>x.type==='clash');
  if(e&&cl&&[cl.a,cl.b].includes(f.title)&&(!f.date||f.date===cl.day))return toast(`انتبه: «${cl.a}» و«${cl.b}» بوقت واحد تقريبًا`);
  if(r.length===1)toast(o.type==='goal'?`هدف جديد: ${o.title}`:`«${o.title}» ${o.repeat?'كل '+(o.repeat.length===7?'يوم':o.repeat.map(i=>C.DAYS[i]).join(' و')):dt(o.date)}${o.time?' الساعة '+o.time:''}`);
  else toast('رتّبتها: '+[e&&cnt(e,'موعد واحد','موعدين','مواعيد','موعد'),t&&cnt(t,'مهمة وحدة','مهمتين','مهام','مهمة'),g&&cnt(g,'هدف واحد','هدفين','أهداف','هدف')].filter(Boolean).join('، '));
}
function ask(title,fields,ok,extra=''){
  const d=$('#dlg');
  d.innerHTML=`<form method="dialog"><h2>${title}</h2>${fields}<div class="acts"><button class="btn w" value="ok">احفظ</button><button class="btn" value="no" formnovalidate>إلغاء</button>${extra}</div></form>`;
  d.returnValue='';
  d.onclose=()=>{const v=d.returnValue;if(v&&v!=='no')ok(v,new FormData(d.querySelector('form')))};
  d.showModal();
}
const catSel=c=>`<label>النوع<select name="cat">${Object.entries(CAT).map(([k,v])=>`<option value="${k}"${k===c?' selected':''}>${v[0]}</option>`).join('')}</select></label>`;
const txt=(l,n,v='',ph='')=>`<label>${l}<input type="text" name="${n}" value="${esc(v)}" placeholder="${ph}" required maxlength="80" autofocus></label>`;
let rec=null;
const A={
mv(b){const e=S.events.find(x=>x.id===b.dataset.id);if(e){e.time=b.dataset.to;save();draw();toast(`«${e.title}» صار الساعة ${e.time}`)}},
late(){const t=today();S.tasks.forEach(x=>{if(!x.done&&x.date<t)x.date=t});save();draw();toast('صاروا على يومك')},
gday(b){const g=S.goals.find(x=>x.id===b.dataset.id);if(g){S.tasks.push({id:uid(),title:'خطوة لهدف: '+g.title,cat:g.cat,date:today(),done:false,goal:g.id});save();draw();toast('انضافت ليومك')}},
tab(b){go(b.dataset.k)},
theme(b){S.theme=b.dataset.k;document.documentElement.dataset.theme=S.theme;save();nav()},
day(b){const n=+b.dataset.n;sel=n?C.key(C.addDays(C.fromKey(sel),n)):today();draw()},
wk(b){const n=+b.dataset.n;wkOff=n?wkOff+n:0;draw()},
yr(b){yearView=+b.dataset.n;draw()},
goto(b){sel=b.dataset.k;go('today')},
ex(b){$('#dt').value=b.textContent;$('#dt').focus()},
mic(b){
  const R=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!R)return toast('متصفحك ما بيدعم الحكي. جرّب Chrome، أو اكتب');
  if(rec)return rec.stop();
  const t=$('#dt');t.value='';rec=new R();rec.lang='ar-JO';rec.interimResults=true;rec.continuous=true;b.classList.add('rec');
  rec.onresult=e=>{t.value=[...e.results].map(r=>r[0].transcript.trim()).filter(Boolean).join('، ')};
  rec.onerror=e=>toast(e.error==='not-allowed'?'اسمح للمايك من المتصفح':'ما سمعتك منيح، جرّب كمان مرة');
  rec.onend=()=>{rec=null;b.classList.remove('rec');if(t.isConnected&&t.value.trim())toast('اقرأها، وبعدين اكبس «رتّبها»')};
  rec.start();toast('عم بسمعك… اكبس كمان مرة لما تخلّص');
},
zekr(b){const z=(day().zekr??=[0,0,0]),i=b.dataset.i;z[i]=z[i]?0:1;up('pray')},
pray(b){const p=day().pray,i=b.dataset.i;p[i]=p[i]?0:1;up('pray','hero')},
water(b){const d=day(),n=+b.dataset.n,o=d.water;d.water=Math.max(0,Math.min(20,o+n));up('water','hero');if(d.water===8&&o<8)toast('8 كاسات! كمّلت ميّ اليوم')},
habit(){const d=day();d.habit=!d.habit;up('habit','hero')},
task(b){const t=S.tasks.find(x=>x.id===b.dataset.id);t.done=!t.done;const tg=t.goal&&S.goals.find(x=>x.id===t.goal);if(tg&&tg.target>1)tg.n=Math.max(0,Math.min(tg.target,tg.n+(t.done?1:-1)));b.classList.toggle('done',t.done);save();setTimeout(()=>up('tasks','hero','coach'),230)},
deltask(b){S.tasks=S.tasks.filter(x=>x.id!==b.dataset.id);up('tasks','hero','coach')},
person(b){const d=day(),p=S.people[b.dataset.i];d.people[p]=!d.people[p];up('people')},
delperson(b){S.people.splice(+b.dataset.i,1);up('people')},
addperson(){ask('مين بدك تسأل عنه؟',txt('الاسم','n'),(v,f)=>{const n=f.get('n').trim();if(n&&!S.people.includes(n)){S.people.push(n);up('people')}})},
ev(b){
  const e=S.events.find(x=>x.id===b.dataset.id),k=b.dataset.k;
  ask('عدّل الموعد',`${txt('شو هو','t',e.title)}<label>الساعة<input type="time" name="h" value="${e.time}" required></label>${catSel(e.cat)}`,(v,f)=>{
    if(v==='del')S.events=S.events.filter(x=>x!==e);else if(v==='skip')(e.skip??=[]).push(k);else{e.title=f.get('t').trim()||e.title;e.time=f.get('h');e.cat=f.get('cat')}
    save();draw();
  },(e.repeat?'<button class="btn" value="skip" formnovalidate>احذفه هاليوم بس</button>':'')+`<button class="btn" value="del" formnovalidate>${e.repeat?'احذفه كله':'احذفه'}</button>`);
},
slot(b,ev){
  const k=b.dataset.k,h=Math.max(H0,Math.min(23,H0+Math.floor((ev.clientY-b.getBoundingClientRect().top)/HH)));
  ask(`موعد ${dt(k)}`,`${txt('شو هو','t')}<label>الساعة<input type="time" name="h" value="${C.pad(h)}:00" required></label>${catSel('me')}`,(v,f)=>{const t=f.get('t').trim();if(t){S.events.push({id:uid(),title:t,date:k,repeat:null,time:f.get('h'),cat:f.get('cat')});save();draw()}});
},
wh(b){setW(b.dataset.k,S.wheel[b.dataset.k]+ +b.dataset.n)},
tip(b){const k=b.dataset.k;S.tasks.push({id:uid(),title:TIP[k],cat:k,date:today(),done:false});save();toast('انضافت ليومك')},
gn(b){const g=S.goals.find(x=>x.id===b.dataset.id),o=g.n,y=scrollY;g.n=Math.max(0,Math.min(g.target,o+ +b.dataset.n));save();draw();scrollTo(0,y);if(g.n===g.target&&o<g.n)toast(`حققت «${g.title}»! مبروك`)},
delgoal(b){if(confirm('أحذف هالهدف؟')){S.goals=S.goals.filter(x=>x.id!==b.dataset.id);save();draw()}},
addgoal(){ask('هدف جديد',txt('شو هو','t','','أقرأ كتب')+'<label>كم مرة<input type="number" name="n" min="1" max="1000000" value="12" required></label>'+catSel('me'),(v,f)=>{const t=f.get('t').trim();if(t){S.goals.push({id:uid(),title:t,target:Math.max(1,parseInt(f.get('n'))||1),n:0,cat:f.get('cat')});save();draw()}})},
exp(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='planner-2027.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)},
imp(){
  const i=document.createElement('input');i.type='file';i.accept='.json,application/json';
  i.onchange=async()=>{try{const j=JSON.parse(await i.files[0].text());if(j.v!==1||![j.tasks,j.events,j.goals,j.people].every(Array.isArray))throw 0;if(!confirm('بتحل محل اللي عندك هلأ. أكمّل؟'))return;S=Object.assign(fresh(),j);save();draw();toast('رجعت نسختك')}catch(e){toast('هالملف مش نسخة من المخطط')}};
  i.click();
}};

document.addEventListener('click',e=>{
  const w=e.target.closest('[data-w]');
  if(w){const r=$('#wheel').getBoundingClientRect(),s=400/r.width;return setW(w.dataset.w,Math.ceil(Math.hypot((e.clientX-r.left)*s-200,(e.clientY-r.top)*s-200)/15))}
  const b=e.target.closest('[data-a]');if(b)A[b.dataset.a](b,e);
});
document.addEventListener('submit',e=>{if(e.target.id==='dump'){e.preventDefault();if(rec)rec.stop();addDump($('#dt').value)}});
document.addEventListener('keydown',e=>{
  if(e.target.id==='dt'&&e.key==='Enter'&&!e.shiftKey){e.preventDefault();addDump(e.target.value)}
  if(e.target.id==='dial'&&/^Arrow/.test(e.key)){e.preventDefault();setSleep((peek(sel)?.sleep||0)+(/Up|Right/.test(e.key)?.25:-.25));up('hero')}
  const h=e.target.closest('[data-h]');if(h&&(e.key==='Enter'||e.key===' ')){e.preventDefault();page(+h.dataset.n);up('hero')}
});
document.addEventListener('change',e=>{const c=e.target.dataset.ch;if(c==='city'){S.city=e.target.value;up('pray')}if(c==='habit'){S.habit=e.target.value.trim()||'عادتي';save()}});

function page(n){const d=day();d.pages=Math.max(0,Math.min(999,d.pages+n));$('#pgn').innerHTML=dots(d.pages);prev.pg=Math.min(1,d.pages/20);$('#c-read .bar i').style.transform=`scaleX(${prev.pg})`;save()}
function setSleep(v){const d=day();d.sleep=Math.max(0,Math.min(12,v));const e=$('#dial');e.innerHTML=dialIn(d.sleep);e.setAttribute('aria-valuenow',d.sleep);$('#slw').textContent=slw(d.sleep);save()}
function dialAt(e){const r=$('#dial').getBoundingClientRect(),s=320/r.width,a=Math.atan2(Math.max(0,160-(e.clientY-r.top)*s),(e.clientX-r.left)*s-160);setSleep(Math.round((1-a/Math.PI)*48)/4)}
// كبس مطوّل على القراءة، وسحب مؤشر النوم
let hold=null,drag=false;
document.addEventListener('pointerdown',e=>{
  if(e.button)return;
  const h=e.target.closest('[data-h]');
  if(h){const n=+h.dataset.n;let w=380;page(n);const tick=()=>{page(n);w=Math.max(45,w*.8);hold=setTimeout(tick,w)};hold=setTimeout(tick,w)}
  if(e.target.closest('#dial')){drag=true;dialAt(e)}
});
const stop=()=>{if(hold){clearTimeout(hold);hold=null;up('hero')}if(drag){drag=false;up('hero')}};
for(const t of['pointerup','pointercancel','blur'])addEventListener(t,stop);
addEventListener('pointermove',e=>{if(drag)dialAt(e)});
document.addEventListener('contextmenu',e=>{if(e.target.closest('[data-h],#dial'))e.preventDefault()});
// يوم جديد والصفحة مفتوحة
let last=today();
setInterval(()=>{const k=today();if(k!==last){if(sel===last)sel=k;last=k;if(!$('#dlg').open)draw()}},30000);
draw();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');
