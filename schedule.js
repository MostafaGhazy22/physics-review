/* PHYZIKA – مواعيد فتح الأسابيع (للصفين). ده الملف الوحيد اللي بيتغير لما المواعيد تتغير.
   start    : يوم فتح الأسبوع الأول. وبعده كل أسبوع يفتح لوحده بعد 7 أيام.
   holidays : أسابيع الإجازة. اكتب تاريخ يوم الجمعة اللي مش هينزل فيه أسبوع جديد، وكل اللي بعده يتأخر أسبوع لوحده.
              مثال أسبوع واحد:  holidays:['2027-01-22']
              مثال أسبوعين:     holidays:['2027-01-22','2027-01-29']
   exams    : امتحانات الفصول، والأسبوع اللي كل امتحان بيفتح معاه (101 = امتحان الفصل الأول). */
var PZ={
 start:'2027-01-01',
 holidays:[],
 exams:{101:3,102:5}
};
function pzDate(n){ // تاريخ فتح الأسبوع رقم n
 var k=PZ.exams[n]||n,p=PZ.start.split('-'),off=PZ.holidays.map(function(h){var q=h.split('-');return new Date(+q[0],q[1]-1,+q[2]).getTime()});
 for(var i=0,s=0;s<200;s++){
  var a=new Date(+p[0],p[1]-1,+p[2]+7*s),z=new Date(+p[0],p[1]-1,+p[2]+7*s+7);
  if(off.some(function(t){return t>=a.getTime()&&t<z.getTime()}))continue;
  if(++i===+k)return a}
 return new Date(+p[0],p[1]-1,+p[2])}
/* الأسبوع يفضل مفتوح للطالب اللي بدأه، وعلى جهاز المدرس بعد ما يدخل لوحة المدرس مرة */
function pzTeacher(){try{return localStorage.getItem('phys-teacher')==='1'}catch(e){return false}}
function pzOpen(n){return new Date()>=pzDate(n)||pzTeacher()}
function pzFmt(d){return d.toLocaleDateString('ar-EG-u-nu-latn',{weekday:'long',day:'numeric',month:'long'})}
