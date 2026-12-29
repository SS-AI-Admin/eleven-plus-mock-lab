import {one,type Draft,type Difficulty,type Art,type Mark} from "./question-types.ts";
const fmt=(n:number)=>Number.isInteger(n)?String(n):String(Number(n.toFixed(4)));
const gcd=(a:number,b:number):number=>b?gcd(b,a%b):Math.abs(a);
const frac=(n:number,d:number)=>{const g=gcd(n,d);return n/g+"/"+d/g;};
function travelChart(values:number[]):Art{
 const labels=["Walk","Bus","Cycle","Car"],max=Math.ceil(Math.max(...values)/5)*5;
 const width=330,height=200,left=42,base=160,h=130;
 const marks:Mark[]=[{kind:"line",x1:left,y1:base,x2:320,y2:base},{kind:"line",x1:left,y1:base,x2:left,y2:base-h}];
 for(let i=0;i<=max;i+=5){const y=base-h*i/max;marks.push({kind:"text",x:left-15,y:y+4,text:String(i),size:10},{kind:"line",x1:left,y1:y,x2:320,y2:y,stroke:"#d6dce5"});}
 values.forEach((v,i)=>{const x=left+17+i*68,barH=h*v/max;marks.push({kind:"rect",x,y:base-barH,w:34,h:barH,fill:"#365e83"},{kind:"text",x:x+17,y:base+17,text:labels[i],size:10},{kind:"text",x:x+17,y:base-barH-4,text:String(v),size:11});});
 return {width,height,marks,description:"Bar chart: "+labels.map((label,i)=>label+" "+values[i]).join(", ")};
}
function compositePlot(width:number,height:number,cutW:number,cutH:number):Art{
 const scale=Math.min(230/width,130/height),x=45,y=25,w=width*scale,h=height*scale,cw=cutW*scale,ch=cutH*scale;
 return {width:330,height:190,marks:[{kind:"rect",x,y,w,h,fill:"#e8f5e9",stroke:"#253a4a"},{kind:"rect",x:x+w-cw-8,y:y+h-ch-8,w:cw,h:ch,fill:"#c4c9ce",stroke:"#253a4a"},{kind:"text",x:x+w/2,y:y-6,text:width+" m",size:11},{kind:"text",x:x-23,y:y+h/2,text:height+" m",size:11},{kind:"text",x:x+w-cw/2-8,y:y+h-ch/2-15,text:cutW+" m",size:11},{kind:"text",x:x+w-cw/2-8,y:y+h-ch/2+1,text:cutH+" m",size:11}],description:`Garden rectangle ${width} by ${height} metres; paved rectangle ${cutW} by ${cutH} metres.`};
}
const M=(skill:string,d:Difficulty,q:string,a:number,w:number[],why:string,unit=""):Draft=>{
 const correct=fmt(a)+unit;
 const wrong=[...new Set(w.filter(n=>Number.isFinite(n)&&n>=0).map(n=>fmt(n)+unit))].filter(x=>x!==correct);
 for(let k=1;wrong.length<4;k++){const v=fmt(a+k)+unit;if(!wrong.includes(v))wrong.push(v);}
 return one("Mathematics",skill,d,q,correct,wrong.slice(0,4),why);
};
const places=["museum","theatre","orchard","aquarium","library","station","sports centre","nature reserve","school","market"];
export function maths(s:number):Draft[]{
 const u=s+1,place=places[s],out:Draft[]=[];
 let a=2467+133*u,b=1876+57*u,c=432+21*u;
 out.push(M("Multi-step arithmetic",3,`A ${place} sold ${a} tickets on Monday and ${b} on Tuesday. ${c} tickets were refunded. How many valid tickets remained?`,a+b-c,[a+b,a+b+c,a-b+c,a+b-c-100],`${a}+${b}−${c}=${a+b-c}.`));
 const boxes=18+u, per=28+2*u, reserved=17+u;
 out.push(M("Division with remainder",4,`There are ${boxes} boxes with ${per} counters in each. After reserving ${reserved} counters, the rest are packed into bags of 12. How many FULL bags can be made?`,Math.floor((boxes*per-reserved)/12),[Math.ceil((boxes*per-reserved)/12),(boxes*per)/12,Math.floor((boxes*per+reserved)/12),Math.floor((boxes*per-reserved)/12)-1],`Calculate ${boxes*per}−${reserved}; divide by 12 and take only complete bags.`));
 const n=4*u+3,d=12*u+15;
 const correct=frac(n,d);
 const wrong=Array.from(new Set([frac(n,d+2),frac(n+1,d),frac(n+2,d+2),frac(d-n,d),frac(n,d+1)])).filter(x=>x!==correct).slice(0,4);
 out.push(one("Mathematics","Simplifying fractions",3,`A bag contains ${n} green beads and ${d-n} yellow beads. What fraction of the beads is green, in its simplest form?`,correct,wrong,`${n} of ${d} beads are green. Simplify to ${correct}.`));
 const whole=4+u, portions=whole*24, used=portions*3/8+portions*1/3;
 out.push(M("Fraction of a quantity",4,`A tank contains ${portions} litres. First 3/8 of the original amount is used, then 1/3 of the original amount. How many litres remain?`,portions-used,[portions-used+portions/24,used,portions- portions*3/8,portions-portions/3],`3/8+1/3=17/24, leaving 7/24 of ${portions}.`," L"));
 const original=100+20*u,sale=original*.8*.85;
 out.push(M("Reverse percentages",5,`After a 20% reduction and then a further 15% off the reduced price, a bicycle costs £${fmt(sale)}. What was the original price?`,original,[sale/.65,sale/.8,sale/.85,sale*1.35],`Successive discounts leave 0.8×0.85=0.68 of the price. Divide £${fmt(sale)} by 0.68.`,""));
 const total=120+24*u, red=total*5/12,blue=total*7/12;
 out.push(M("Ratio changes",5,`Red and blue counters are in the ratio 5:7, with ${total} counters altogether. How many blue counters must be removed to make the ratio 1:1?`,blue-red,[red,blue,total/12,blue-red+5],`There are ${red} red and ${blue} blue counters; the difference is ${blue-red}.`));
 const speed=24+6*u,minutes=45,dist=speed*minutes/60;
 out.push(M("Rate and time",4,`A cyclist travels ${dist} km in ${minutes} minutes at a constant speed. How far will the cyclist travel in 1 hour 20 minutes at the same speed?`,speed*4/3,[dist*4/3,speed,speed*1.2,speed*1.5],`Speed is ${speed} km/h; 80 minutes is 4/3 of an hour.`," km"));
 const start=8*60+17+u*3, duration=138+u*5, arrival=start+duration;
 const time=(v:number)=>Math.floor(v/60)+":"+String(v%60).padStart(2,"0");
 out.push(one("Mathematics","Timetable",4,`A train leaves at ${time(start)}. It travels for ${duration-15} minutes and is held for an extra 15 minutes. When does it arrive?`,time(arrival),[time(arrival-15),time(arrival+15),time(arrival-60),time(arrival+5)],`Add ${duration-15}+15=${duration} minutes to the departure time.`));
 const width=18+u,height=9+u, cutW=4+u,cutH=3+u, area=width*height-cutW*cutH;
 out.push({...M("Composite area",4,`A rectangular garden measures ${width} m by ${height} m. A ${cutW} m by ${cutH} m paved rectangle lies wholly inside it. Grass covers the rest. What area is grass?`,area,[width*height,area+cutW*cutH/2,width*height-cutW-cutH,cutW*cutH],`Subtract ${cutW*cutH} m² from ${width*height} m².`," m²"),art:compositePlot(width,height,cutW,cutH)});
 const side=9+u, samePer=4*side;
 // A rectangle has length side+3; perimeter equals the square.
 const l=side+3,w=side-3;
 out.push(M("Perimeter and area",4,`A square has side ${side} cm. A rectangle has the same perimeter, but its length is ${l} cm. What is the rectangle's area?`,l*w,[side*side,l*side,samePer,l+w],`Half the perimeter is ${samePer/2}; the width is ${w}. Area = ${l}×${w}.`," cm²"));
 const scores=[12+u,18+2*u,16+u,22+u],mean=20+2*u,sum=mean*5,missing=sum-scores.reduce((x,y)=>x+y,0);
 out.push(M("Mean with missing value",4,`Five scores have mean ${mean}. Four are ${scores.join(", ")}. What is the fifth score?`,missing,[mean,missing+5,missing-4,sum-scores[0]],`The total is ${sum}. Subtract the sum of the four known scores.`));
 const dec=(2*u+1)/16, percent=dec*100;
 out.push(M("Decimal conversion",3,`Write ${fmt(dec)} as a percentage.`,percent,[dec,dec*10,percent/2,percent+10],`Multiply a decimal by 100 to express it as a percentage.`,"%"));
 const x=u+8,mul=4+u,add=3+u,rhs=mul*(x-add);
 out.push(M("Equation",4,`A machine subtracts ${add} from a number, then multiplies the result by ${mul}. Its output is ${rhs}. What was the original number?`,x,[rhs/mul,rhs/mul-add,(rhs+add)/mul,x+mul],`Reverse the operations: ${rhs}÷${mul}+${add}=${x}.`));
 const k=6+u, common=k*12;
 out.push(M("Common multiples",4,`Two bells ring together now. One rings every ${k*3} minutes, the other every ${k*4} minutes. After how many minutes will they next ring together?`,common,[k*7,k,k*6,k*24],`The least common multiple of ${k*3} and ${k*4} is ${common}.`," min"));
 const length=12+u, breadth=6+u, h=4+u,cube=2,volume=length*breadth*h,cubecount=Math.floor(length/cube)*Math.floor(breadth/cube)*Math.floor(h/cube);
 out.push(M("Volume and packing",5,`A box has internal dimensions ${length} cm by ${breadth} cm by ${h} cm. How many 2 cm cubes can be packed in rows parallel to the edges?`,cubecount,[volume/8,Math.floor(volume/8),Math.floor(length/2)*Math.floor(breadth/2)*(Math.floor(h/2)+1),cubecount+2],`Each dimension fits only whole cubes: ${Math.floor(length/2)}×${Math.floor(breadth/2)}×${Math.floor(h/2)}=${cubecount}.`));
 const ratio=5+u,cm=3.5+u/2,km=ratio*cm;
 out.push(M("Map scale",4,`A map uses a scale where 1 cm represents ${ratio} km. A route measures ${fmt(cm)} cm on the map. A diversion adds 1.5 km. What is the new real distance?`,km+1.5,[km,ratio*(cm+1.5),km-1.5,cm+ratio+1.5],`Convert the map distance (${fmt(km)} km), then add 1.5 km.`," km"));
 const redN=4+u,blueN=6+u,green=5+u,t=redN+blueN+green;
 const pr=frac(blueN,t-1),pd=[frac(blueN,t),frac(blueN-1,t-1),frac(redN,t-1),frac(green,t-1),frac(blueN,t+1)];
 out.push(one("Mathematics","Conditional probability",5,`A bag has ${redN} red, ${blueN} blue and ${green} green counters. One red counter is removed and not replaced. What is the probability that the next counter is blue?`,pr,[...new Set(pd)].filter(v=>v!==pr).slice(0,4),`There are ${t-1} counters left, of which ${blueN} are blue.`));
 const seq=[u+3];for(let i=0;i<3;i++)seq.push(seq.at(-1)!*2+(i%2===0?u:-u));const next=seq[3]*2-u;
 out.push(M("Alternating sequence",5,`Find the next term: ${seq.join(", ")}, ___`,next,[seq[3]*2+u,seq[3]+u,seq[3]*2,next+1],`Double each term and alternately add and subtract ${u}. The next step subtracts ${u}.`));
 const table=[8+u,13+u,5+2*u,16+u],combined=table[0]+table[2],totalCount=table.reduce((v,n)=>v+n,0),pFrac=frac(combined,totalCount);
 out.push({...one("Mathematics","Data interpretation",4,`The chart shows how visitors travelled to the ${place}. What fraction of respondents walked OR cycled?`,pFrac,[...new Set([frac(table[0],totalCount),frac(table[2],totalCount),frac(table[1]+table[3],totalCount),frac(combined,totalCount+1),frac(combined,totalCount-1)])].filter(v=>v!==pFrac).slice(0,4),`Add walking and cycling (${combined}), then divide by all ${totalCount} respondents.`),art:travelChart(table)});
 const totalPages=240+20*u,read=totalPages/5,perDay=8+u,remaining=totalPages-read,days=Math.ceil(remaining/perDay);
 out.push(M("Multi-step planning",4,`A book has ${totalPages} pages. A reader has finished 20% of it. From tomorrow the reader will read at most ${perDay} pages a day. What is the fewest additional days required?`,days,[Math.floor(remaining/perDay),Math.ceil(totalPages/perDay),Math.ceil(read/perDay),days+2],`There are ${remaining} pages left; divide by ${perDay} and round up.`," days"));
 return out;
}
