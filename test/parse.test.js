// شغّلها: node --test
const test=require('node:test'),assert=require('node:assert');
const C=require('../core.js');
const now=new Date(2026,11,19); // سبت
const T=[
['دكتور الأسنان الثلاثاء الساعة 4',{type:'event',title:'دكتور الأسنان',date:'2026-12-22',time:'16:00',cat:'health'}],
['جيم كل أحد وثلاثاء وخميس الساعة 7 الصبح',{type:'event',title:'جيم',repeat:[0,2,4],time:'07:00'}],
['كل يوم مشي الساعة 6 الصبح',{repeat:[0,1,2,3,4,5,6],time:'06:00',title:'مشي'}],
['أتصل بأمي بكرة',{type:'task',title:'أتصل بأمي',date:'2026-12-20',cat:'family'}],
['بدي أقرأ 12 كتاب بـ2027',{type:'goal',title:'أقرأ 12 كتاب',target:12,cat:'learn'}],
['نفسي أقرأ 12 كتاب بـ2027',{type:'goal',title:'أقرأ 12 كتاب',target:12}],
['نفسي أحفظ جزء عم هالسنة',{type:'goal',title:'أحفظ جزء عم',target:1}],
['عيد ميلاد أخوي 25/12',{type:'task',title:'عيد ميلاد أخوي',date:'2026-12-25'}],
['موعد الجواز 5/1',{date:'2027-01-05'}],
['اجتماع الساعة أربعة ونص بعد بكرة',{type:'event',title:'اجتماع',date:'2026-12-21',time:'16:30',cat:'work'}],
['عشا مع الشباب الخميس الساعة 9 المسا',{title:'عشا مع الشباب',date:'2026-12-24',time:'21:00',cat:'friends'}],
['مراجعة الساعة ١٠:٣٠ الاثنين',{title:'مراجعة',date:'2026-12-21',time:'10:30'}],
['غدا العيلة الجمعة الساعة 2',{title:'غدا العيلة',date:'2026-12-25',time:'14:00',cat:'family'}],
['اجتماع غدا الساعة 11 الصبح',{title:'اجتماع',date:'2026-12-20',time:'11:00'}],
['أشتري خبز',{type:'task',title:'أشتري خبز',date:'2026-12-19'}],
];
for(const[s,w]of T)test(s,()=>{const r=C.parseOne(s,now);for(const k in w)assert.deepEqual(r[k],w[k],k+': '+JSON.stringify(r))});
test('بيفصل الجمل',()=>assert.equal(C.parse('لازم أدفع الفاتورة وبعدين أمشي اليوم بالليل، أشتري خبز',now).length,3));
test('صلاة عمّان بفرق دقيقتين بالكثير عن طريقة الأردن بـ aladhan',()=>{
  const ref={'2026-12-19':['06:04','12:33','15:17','17:40','19:03'],'2027-02-08':['06:02','12:50','15:53','18:21','19:39'],'2027-06-21':['03:51','12:38','16:18','19:50','21:26']},m=x=>+x.slice(0,2)*60+ +x.slice(3);
  for(const k in ref)C.prayers(C.fromKey(k)).forEach(([,v],i)=>assert.ok(Math.abs(m(v)-m(ref[k][i]))<=2,k+' '+i+' '+v));
});
test('رمضان 2027',()=>assert.equal(C.key(C.nextHijri(now,9,1)),'2027-02-08'));
