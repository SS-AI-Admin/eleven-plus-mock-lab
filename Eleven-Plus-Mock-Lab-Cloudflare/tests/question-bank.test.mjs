import assert from "node:assert/strict";
import test from "node:test";
import {mocks,sections} from "../app/mock-data.ts";
import {domains,isCorrect} from "../app/question-types.ts";
const all=mocks.flatMap(m=>m.questions);
test("ten full mocks; 20 independently assembled instances per domain",()=>{
 assert.equal(mocks.length,10);assert.equal(all.length,800);
 for(const m of mocks){assert.equal(m.questions.length,80);for(const d of domains)assert.equal(m.questions.filter(q=>q.domain===d).length,20);}
});
test("five distinct choices with valid answer keys and explanations",()=>{
 for(const q of all){assert.equal(q.o.length,5,q.id);assert.equal(new Set(q.o).size,5,q.id);assert(q.a.length===1||q.a.length===2,q.id);assert(q.a.every(a=>Number.isInteger(a)&&a>=0&&a<5),q.id);assert.equal(new Set(q.a).size,q.a.length,q.id);assert(q.why.length>15,q.id);assert(isCorrect(q,[...q.a].reverse()));assert(!isCorrect(q,[]));if(q.a.length===2)assert(!isCorrect(q,[q.a[0]]));}
});
test("no repeated full question content across ten mocks, including visual geometry",()=>{
 const signatures=new Map();
 for(const q of all){const signature=JSON.stringify([q.q,[...q.o].sort(),q.art?.marks,q.optionArt?.map(a=>JSON.stringify(a.marks)).sort()]);assert(!signatures.has(signature),q.id+" duplicates "+signatures.get(signature));signatures.set(signature,q.id);}
});
test("all spatial questions contain graphical stimuli and visual options are distinct",()=>{
 for(const q of all.filter(q=>q.domain==="Spatial reasoning")){assert(q.art?.marks.length,q.id);if(q.optionArt){assert.equal(q.optionArt.length,5,q.id);assert.equal(new Set(q.optionArt.map(a=>JSON.stringify(a.marks))).size,5,q.id);for(const a of q.optionArt){assert(a.width>0&&a.height>0&&a.marks.length>0,q.id);}}}
});
test("reading passages are substantive and have six passage-specific questions",()=>{
 for(const m of mocks){assert(m.passage.split(/\s+/).length>=250,m.title);assert.equal(m.questions.filter(q=>q.reading).length,6);}
});
test("answer positions do not reveal a dominant option",()=>{
 const counts=[0,0,0,0,0];for(const q of all)for(const a of q.a)counts[a]++;
 const average=counts.reduce((a,b)=>a+b)/5;for(const n of counts)assert(Math.abs(n-average)/average<.10,counts.join(", "));
 for(const m of mocks){const maths=m.questions.filter(q=>q.domain==="Mathematics");for(let i=0;i<5;i++)assert.equal(maths.filter(q=>q.a[0]===i).length,4);}
});
test("both profiles cover all 80 questions once and run 90 minutes of timed work",()=>{
 for(const p of ["kendrick","bucks"]){const v=sections(p),indices=v.flatMap(s=>s.indices).sort((a,b)=>a-b);assert.deepEqual(indices,Array.from({length:80},(_,i)=>i));assert.equal(v.reduce((n,s)=>n+s.seconds,0),90*60);}
});
test("independent recalculation of all 200 maths answer keys",()=>{
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const ratio=(a,b)=>{const g=gcd(a,b);return (a/g)+"/"+(b/g);};
 const number=s=>Number.parseFloat(s);
 for(const mock of mocks){
  const u=mock.id,qs=mock.questions.filter(q=>q.domain==="Mathematics");
  const validTickets=2467+133*u+1876+57*u-(432+21*u);
  const totalCounters=(18+u)*(28+2*u)-(17+u), fracNumerator=4*u+3,fracDenominator=12*u+15;
  const tank=(4+u)*24,coat=100+20*u,total=120+24*u,speed=24+6*u;
  const minutes=8*60+17+3*u+138+5*u,arrival=Math.floor(minutes/60)+":"+String(minutes%60).padStart(2,"0");
  const plot=(18+u)*(9+u)-(4+u)*(3+u);
  const mean=5*(20+2*u)-((12+u)+(18+2*u)+(16+u)+(22+u));
  const cubePacking=[12+u,6+u,4+u].reduce((x,n)=>x*Math.floor(n/2),1);
  const scale=(5+u)*(3.5+u/2)+1.5;
  const totalBeads=(4+u)+(6+u)+(5+u)-1;
  const start=u+3,s1=2*start+u,s2=2*s1-u,s3=2*s2+u,seq=2*s3-u;
  const data=[8+u,13+u,5+2*u,16+u],walkCycle=data[0]+data[2];
  const expected=[validTickets,Math.floor(totalCounters/12),ratio(fracNumerator,fracDenominator),tank*7/24,coat,total*2/12,speed*4/3,arrival,plot,(9+u+3)*(9+u-3),mean,(2*u+1)/16*100,u+8,(6+u)*12,cubePacking,scale,ratio(6+u,totalBeads),seq,ratio(walkCycle,data.reduce((a,b)=>a+b,0)),Math.ceil((240+20*u)*.8/(8+u))];
  qs.forEach((q,i)=>{const value=q.o[q.a[0]],answer=expected[i];if(typeof answer==="number")assert(Math.abs(number(value)-answer)<.0001,`${q.id}: ${value} vs ${answer}`);else assert.equal(value,answer,q.id);});
 }
});
