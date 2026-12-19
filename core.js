// منطق بدون واجهة: تواريخ، فهم الجمل العربية، أوقات الصلاة
(function(root){
const DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const MONTHS=['كانون الثاني','شباط','آذار','نيسان','أيار','حزيران','تموز','آب','أيلول','تشرين الأول','تشرين الثاني','كانون الأول'];
const pad=n=>String(n).padStart(2,'0');
const key=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const fromKey=k=>{const[a,b,c]=k.split('-').map(Number);return new Date(a,b-1,c)};
const addDays=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const weekStart=d=>addDays(d,-d.getDay());
const diffDays=(a,b)=>Math.round((Date.UTC(b.getFullYear(),b.getMonth(),b.getDate())-Date.UTC(a.getFullYear(),a.getMonth(),a.getDate()))/864e5);

// توحيد الإملاء للمطابقة، بنفس الطول عشان نقص من النص الأصلي
const norm=s=>s.replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ًٌٍَُِّْ]/g,'');
const DAYRX=[['الاحد|احد',0],['الاثنين|الاتنين|اثنين|اتنين',1],['الثلاثاء|الثلاثا|التلاتا|الثلاثه|ثلاثاء',2],['الاربعاء|الاربعا|اربعاء',3],['الخميس|خميس',4],['الجمعه|جمعه',5],['السبت|سبت',6]];
const NUMS={'وحده':1,'واحده':1,'ثنتين':2,'تنتين':2,'ثلاثه':3,'تلاته':3,'اربعه':4,'خمسه':5,'سته':6,'سبعه':7,'ثمانيه':8,'تمانيه':8,'تسعه':9,'عشره':10,'احدعش':11,'حدعش':11,'اثنعش':12,'طنعش':12};
const CATS=[['faith','صلا|قران|الجامع(?!ه)|مسجد|عمره|صيام|رمضان'],['family','امي|ابوي|اهلي|عيل|اخوي|اختي|زوج|مرتي|ولاد|خال|عمت|ستي|سيدي'],['health','دكتور|اسنان|جيم|رياض|مشي|تمرين|دوا|نوم|وزن|مي |ركض|امشي|فوتبول|كره قدم'],['money','مصار|دينار|وفر|تحويش|فاتور|بنك|قسط|ديون'],['learn','كتاب|كتب|اقرا|دورة|دوره|كورس|دراس|جامع|امتحان|لغه|انجليز|اتعلم'],['friends','صاحب|اصحاب|شباب|عزوم|عيد ميلاد|سهر'],['work','شغل|اجتماع|عميل|زبون|مشروع|محل|دوام|تسليم|فيديو|ريل|تصوير']];
function category(t){const n=norm(t)+' ';for(const[c,r]of CATS)if(new RegExp('(^|\\s)(و|ال|بال|لل|ب|ل|ع)?('+r+')').test(n))return c;return'me'}

function splitDump(text){
  return text.replace(/([0-9٠-٩])\s*[.]\s*([0-9٠-٩])/g,'$1.$2').split(/[\n،,؛;.!؟?]+|\s+(?:و?بعدين|و?كمان|وبعدها)\s+/).map(s=>s&&s.trim()).filter(s=>s&&s.length>1);
}
function parseOne(raw,now){
  raw=raw.replace(/ـ/g,'').trim();let s=raw,n=norm(s);
  const cut=(i,l)=>{s=s.slice(0,i)+' '+s.slice(i+l);n=n.slice(0,i)+' '+n.slice(i+l)};
  // لازم الطول يضل نفسه بين الأصل والموحّد
  if(n.length!==s.length){s=s.replace(/[ًٌٍَُِّْ]/g,'');n=norm(s)}
  const take=rx=>{const m=n.match(rx);if(!m)return null;const lead=m[0].match(/^\s*/)[0].length;cut(m.index+lead,m[0].length-lead);return m};
  let date=null,repeat=null,time=null;
  const E='(?=\\s|$)',B='(?:^|\\s)';
  const gm=n.match(new RegExp(B+'(?:هدفي|نفسي|السنه الجايه|بسنه 2027|ب ?2027|في 2027|هالسنه|ب ?السنه)'+E));
  if(gm){
    let t=s; take(new RegExp(B+'(?:بسنه 2027|ب ?2027|في 2027|هالسنه|ب ?السنه الجايه|السنه الجايه|ب ?السنه)'+E)); take(new RegExp('^(?:هدفي|نفسي|بدي|حابب|حابه)'+E));
    t=s.replace(/\s+/g,' ').trim(); const num=norm(t).match(/(\d[\d]*)/);
    return{type:'goal',title:t||raw,target:num?Math.max(1,Math.min(1e6,+num[1])):1,cat:category(raw)};
  }
  // وقت
  let m=take(new RegExp(B+'(?:ال)?ساعه\\s+(\\d{1,2})(?::(\\d{2}))?'+E))||take(new RegExp(B+'(?:ع|عال|على)?\\s*(\\d{1,2}):(\\d{2})'+E));
  let h=null,mi=0;
  if(m){h=+m[1];mi=+(m[2]||0)}
  else{m=n.match(new RegExp(B+'(?:ال)?ساعه\\s+(?:ال)?('+Object.keys(NUMS).join('|')+')'+E));if(m){h=NUMS[m[1]];take(new RegExp(B+'(?:ال)?ساعه\\s+(?:ال)?'+m[1]+E))}}
  if(h!==null&&(h>23||mi>59)){h=null;mi=0}
  if(h!==null){if(take(new RegExp(B+'ونص'+E)))mi=30;else if(take(new RegExp(B+'وربع'+E)))mi=15;else if(take(new RegExp(B+'الا ربع'+E))){h=h-1||12;mi=45}}
  const part=take(new RegExp(B+'(?:ال|ب ?ال|عال|ع ?ال)?(صبح|ظهر|عصر|مغرب|مساء|مسا|ليل)'+E));
  if(part){const p=part[1],def={'صبح':9,'ظهر':13,'عصر':16,'مغرب':18,'مسا':19,'مساء':19,'ليل':21}[p];
    if(h===null)h=def;else if(p==='صبح'){if(h===12)h=0}else if(p==='ليل'&&h===12)h=0;else if(p==='ظهر'&&h>=11){}else if(h<12)h+=12}
  else if(h!==null&&h>=1&&h<=7)h+=12;
  if(h!==null)time=pad(h)+':'+pad(mi);
  // تكرار
  const all=DAYRX.map(d=>d[0]).join('|');
  let rm=n.match(new RegExp(B+'كل\\s+((?:(?:و ?)?(?:'+all+')(?:\\s+|$))+)'));
  if(rm){repeat=DAYRX.filter(([r])=>new RegExp(B+'(?:و ?)?(?:'+r+')'+E).test(rm[1])).map(d=>d[1]);const i=rm.index+rm[0].match(/^\s*/)[0].length;cut(i,rm[0].trim().length)}
  else if(take(new RegExp(B+'كل يوم'+E)))repeat=[0,1,2,3,4,5,6];
  // تاريخ
  if(!repeat){
    if(take(new RegExp(B+'بعد (?:بكره|بكرا)'+E)))date=addDays(now,2);
    else if(take(new RegExp(B+'(?:بكره|بكرا)'+E)))date=addDays(now,1);
    else if(take(new RegExp(B+'اليوم'+E)))date=addDays(now,0);
    else if(m=take(new RegExp(B+'(?:يوم )?(\\d{1,2})(?:/| ?شهر ?|-)(\\d{1,2})'+E))){const D=+m[1],M=+m[2];if(M>=1&&M<=12&&D>=1&&D<=31){date=new Date(now.getFullYear(),M-1,D);if(diffDays(now,date)<0)date=new Date(now.getFullYear()+1,M-1,D)}}
    else for(const[r,i]of DAYRX){if(take(new RegExp(B+'(?:يوم )?(?:'+r+')(?: الجاي| الجايه)?'+E))){const d=(i-now.getDay()+7)%7;date=addDays(now,d);break}}
    // «غدا» بأول الجملة أو مع يوم معروف = وجبة، غير هيك = بكرة
    if(!date&&/\S/.test(n.split(/(?:^|\s)غدا(?=\s|$)/)[0])&&take(new RegExp(B+'غدا'+E)))date=addDays(now,1);
  }
  let title=s.replace(/\s+/g,' ').trim().replace(/^(?:و\s+|لازم |عندي |بدي )/,'').trim()||raw;
  const cat=category(raw);
  if(time||repeat)return{type:'event',title,date:repeat?null:key(date||addDays(now,0)),repeat,time:time||'09:00',cat};
  return{type:'task',title,date:key(date||addDays(now,0)),cat};
}
const parse=(text,now=new Date())=>splitDump(text).map(x=>parseOne(x,now));

// أوقات الصلاة: فجر وعشاء 18 درجة، عصر شافعي، توقيت الأردن +3
const CITIES={'عمّان':[31.9539,35.9106],'إربد':[32.5556,35.85],'الزرقاء':[32.0728,36.088],'العقبة':[29.5321,35.0063]};
function prayers(d,city='عمّان',tz=3){
  const[lat,lng]=CITIES[city]||CITIES['عمّان'],R=Math.PI/180,sin=x=>Math.sin(x*R),cos=x=>Math.cos(x*R),tan=x=>Math.tan(x*R);
  const base=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5+2440587.5-lng/360;
  const sun=t=>{const D=base+t/24-2451545,g=357.529+.98560028*D,q=280.459+.98564736*D,L=q+1.915*sin(g)+.02*sin(2*g),e=23.439-3.6e-7*D;
    let ra=Math.atan2(cos(e)*sin(L),cos(L))/R/15;ra=((ra%24)+24)%24;let eq=((q/15-ra)%24+24)%24;if(eq>12)eq-=24;return{dec:Math.asin(sin(e)*sin(L))/R,eq}};
  const noon=t=>12-sun(t).eq,ang=(a,t,dir)=>{const{dec}=sun(t),x=(-sin(a)-sin(dec)*sin(lat))/(cos(dec)*cos(lat));return noon(t)+dir*Math.acos(Math.max(-1,Math.min(1,x)))/R/15};
  const asr=t=>{const{dec}=sun(t);return ang(-Math.atan(1/(1+tan(Math.abs(lat-dec))))/R,t,1)};
  const fix=tz-lng/15,f=(x,add=0)=>{const v=Math.round((x+fix)*60)+add;return pad(Math.floor(v/60)%24)+':'+pad(v%60)};
  return[['الفجر',f(ang(18,5,-1))],['الظهر',f(noon(12))],['العصر',f(asr(15))],['المغرب',f(ang(.833,18,1),5)],['العشاء',f(ang(18,18,1))]];
}
let hf;function hijri(d){hf=hf||new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'numeric',year:'numeric'});const p={};hf.formatToParts(d).forEach(x=>p[x.type]=parseInt(x.value));return{d:p.day,m:p.month,y:p.year}}
function nextHijri(from,m,day){for(let i=0;i<400;i++){const x=addDays(from,i),h=hijri(x);if(h.m===m&&h.d===day)return x}return null}
// مساعد نوفا: قواعد ثابتة بتشتغل على الجهاز، بدون أي سيرفر. بترجّع اقتراحات مرتبة حسب الأهمية.
const mins=t=>{const[h,m]=t.split(':').map(Number);return h*60+m};
const eventsOn=(S,k)=>{const d=fromKey(k).getDay();return S.events.filter(e=>e.date===k||(e.repeat&&e.repeat.includes(d)&&!(e.skip||[]).includes(k))).sort((a,b)=>a.time<b.time?-1:1)};
function freeAt(S,k,skip,from){for(let h=Math.max(8,from);h<=21;h++)if(eventsOn(S,k).every(e=>e.id===skip||Math.abs(mins(e.time)-h*60)>=60))return pad(h)+':00';return null}
function coach(S,now){
  const t=key(now),o=[],hm=pad(now.getHours())+':'+pad(now.getMinutes());
  for(let i=0;i<7;i++){
    const k=key(addDays(now,i)),ev=eventsOn(S,k).filter(e=>i||e.time>hm);
    const j=ev.findIndex((e,n)=>n&&mins(e.time)-mins(ev[n-1].time)<60);
    if(j<1)continue;
    const a=ev[j-1],b=ev[j],mv=!b.repeat?b:!a.repeat?a:null,to=mv&&freeAt(S,k,mv.id,Math.max(Math.floor(mins(b.time)/60)+1,i?0:now.getHours()+1));
    o.push({type:'clash',day:k,a:a.title,b:b.title,id:mv&&mv.id,title:mv&&mv.title,to});break;
  }
  const late=S.tasks.filter(x=>!x.done&&x.date<t);
  if(late.length)o.push({type:'late',n:late.length,title:late[0].title});
  const next=eventsOn(S,t).find(e=>e.time>hm);
  if(next)o.push({type:'next',title:next.title,time:next.time,left:mins(next.time)-mins(hm)});
  const y=now.getFullYear()===2027,past=y?diffDays(new Date(2027,0,1),now)+1:0,left=y?365-past+1:365;
  // الهدف الأكثر تأخيرًا عن وتيرته
  const g=S.goals.filter(x=>x.n<x.target).map(x=>({g:x,gap:past/365-x.n/x.target})).sort((a,b)=>b.gap-a.gap)[0];
  if(g&&now.getFullYear()<=2027&&!S.tasks.some(x=>x.goal===g.g.id&&x.date===t)){const every=Math.max(1,Math.floor(left/(g.g.target-g.g.n)));o.push({type:'goal',id:g.g.id,title:g.g.title,left:g.g.target-g.g.n,every,behind:y&&g.gap>.04})}
  const sl=[1,2,3].map(i=>S.days[key(addDays(now,-i))]?.sleep).filter(v=>v!=null);
  if(sl.length===3&&sl.reduce((a,b)=>a+b,0)/3<6)o.push({type:'sleep'});
  return o;
}
root.Core={eventsOn,coach,DAYS,MONTHS,pad,key,fromKey,addDays,weekStart,diffDays,norm,parse,parseOne,category,prayers,CITIES,hijri,nextHijri};
if(typeof module!=='undefined')module.exports=root.Core;
})(typeof window!=='undefined'?window:globalThis);
