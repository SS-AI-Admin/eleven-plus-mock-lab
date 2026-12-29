import {one,shuffle,type Art,type Draft,type Mark} from "./question-types.ts";
const ink="#19283a",white="#fff";
const mod=(n:number,m:number)=>(n%m+m)%m;
type Figure={shape:number;angle:number;filled:boolean;dots:number};
const shapes=[
 [[-20,-9],[1,-9],[1,-19],[22,0],[1,19],[1,9],[-20,9]],
 [[-18,-20],[-5,-20],[-5,6],[20,6],[20,20],[-18,20]],
 [[-19,16],[20,16],[-6,-22]],
 [[-21,17],[20,17],[11,-18],[-15,-18]],
 [[-21,0],[-5,-20],[20,-8],[15,17],[-9,20]]
];
function figure(f:Figure,x:number,y:number):Mark[]{
 return [{kind:"polygon",points:shapes[f.shape].map(([px,py])=>`${px+x},${py+y-5}`).join(" "),fill:f.filled?ink:white,stroke:ink,rotate:f.angle,cx:x,cy:y-5},
 ...Array.from({length:f.dots},(_,i):Mark=>({kind:"circle",cx:x+(i-(f.dots-1)/2)*8,cy:y+26,r:2.5,fill:ink}))];
}
function tile(f:Figure):Art{return{width:76,height:76,marks:figure(f,38,35),description:`Figure ${f.shape+1}, rotation ${f.angle} degrees, ${f.filled?"filled":"outline"}, ${f.dots} dots`};}
function panel(figs:(Figure|null)[],cols:number):Art{
 const marks:Mark[]=[];for(let i=0;i<figs.length;i++){const x=(i%cols)*76,y=Math.floor(i/cols)*76;marks.push({kind:"rect",x:x+1,y:y+1,w:74,h:74,fill:white,stroke:"#b8c5d1"});const f=figs[i];if(f)marks.push(...figure(f,x+38,y+35));else marks.push({kind:"text",x:x+38,y:y+45,text:"?",size:27});}
 return {width:cols*76,height:Math.ceil(figs.length/cols)*76,marks,description:"Pattern panels with one missing figure; inspect shape, rotation, shading and dots."};
}
const cycle=(f:Figure,shift:number):Figure=>({...f,angle:mod(f.angle+shift,360)});
function distract(f:Figure):Figure[]{return [cycle(f,90),{...f,filled:!f.filled},{...f,dots:f.dots%5+1},{...f,shape:(f.shape+1)%5}];}
const picture=(skill:string,d:4|5,q:string,art:Art,choices:Art[],why:string):Draft=>({...one("Spatial reasoning",skill,d,q,"Diagram 1",["Diagram 2","Diagram 3","Diagram 4","Diagram 5"],why),art,optionArt:choices});
function matrix(k:number):Draft{
 const shape=Math.floor(k/8)%5,angle=(k%4)*90,dots=Math.floor(k/4)%5+1,filled=k%2===0;
 const at=(r:number,c:number):Figure=>({shape:(shape+r)%5,angle:mod(angle+c*90,360),filled:(r+c)%2===0?filled:!filled,dots:mod(dots-1+r+c,5)+1});
 const f=at(2,2),p=Array.from({length:9},(_,i)=>i===8?null:at(Math.floor(i/3),i%3));
 return picture("3×3 matrices",5,"Which diagram completes the 3 × 3 matrix?",panel(p,3),[f,...distract(f)].map(tile),"The shape changes down each column; orientation advances 90° across each row; shading alternates and the dot count increases cyclically.");
}
// Use a fully inferable 2-shape alternation rather than a missing fifth shape in a cycle.
function alternating(k:number):Draft{
 const base:Figure={shape:k%5,angle:Math.floor(k/5)%4*90,filled:k%2===0,dots:Math.floor(k/4)%5+1};
 const at=(i:number):Figure=>({shape:i%2===0?base.shape:(base.shape+1+Math.floor(k/10)%3)%5,angle:mod(base.angle+90*i,360),filled:i%2===0?base.filled:!base.filled,dots:mod(base.dots-1+i,5)+1});
 const f=at(4);return picture("Sequences",4,"Which diagram comes next?",panel([at(0),at(1),at(2),at(3),null],5),[f,...distract(f)].map(tile),"The two shapes alternate, each figure turns 90°, shading alternates and the dot count increases by one, wrapping from five to one.");
}
function analogy(k:number):Draft{
 const a:Figure={shape:k%5,angle:Math.floor(k/5)%4*90,filled:k%2===0,dots:k%4+1};
 const b:Figure={shape:(a.shape+2)%5,angle:mod(a.angle+90,360),filled:!a.filled,dots:a.dots+1};
 const c:Figure={shape:(a.shape+3)%5,angle:mod(a.angle+180,360),filled:!a.filled,dots:Math.floor(k/7)%4+1};
 // Shape stays unchanged within each pair so that the transformation is unambiguous.
 b.shape=a.shape;
 const f:Figure={...c,angle:mod(c.angle+90,360),filled:!c.filled,dots:c.dots+1};
 return picture("Visual analogies",5,"The first row shows a transformation. Apply the same transformation to the second row.",panel([a,b,c,null],2),[f,...distract(f)].map(tile),"Keep the shape, rotate 90° clockwise, reverse the shading and add one dot.");
}
type Spot={x:number;y:number;filled:boolean};
function grid(spots:Spot[],n:number,fold=false):Art{
 const unit=22,w=n*unit,marks:Mark[]=[];
 for(let i=0;i<=n;i++){marks.push({kind:"line",x1:0,y1:i*unit,x2:w,y2:i*unit,stroke:"#b3bfcc"},{kind:"line",x1:i*unit,y1:0,x2:i*unit,y2:w,stroke:"#b3bfcc"});}
 if(fold)marks.push({kind:"line",x1:w/2,y1:0,x2:w/2,y2:w,stroke:ink,dash:true},{kind:"line",x1:0,y1:w/2,x2:w,y2:w/2,stroke:ink,dash:true});
 for(const s of spots)marks.push({kind:"circle",cx:(s.x+.5)*unit,cy:(s.y+.5)*unit,r:6,fill:s.filled?ink:white,stroke:ink});
 return{width:w,height:w,marks,description:spots.map(s=>`${s.filled?"solid":"outline"} dot row ${s.y+1}, column ${s.x+1}`).join("; ")};
}
const spotKey=(s:Spot[])=>s.map(p=>`${p.x},${p.y},${p.filled}`).sort().join(";");
function reflection(k:number):Draft{
 const n=5+(k%2);const cells=shuffle(Array.from({length:n*n},(_,i)=>i),7919+k*137).slice(0,5);
 const src=cells.map((i,j)=>({x:i%n,y:Math.floor(i/n),filled:j%2===0}));
 const transform=(fn:(p:Spot)=>Spot)=>src.map(fn);
 const correct=transform(p=>({...p,x:n-1-p.x}));
 const candidates=[transform(p=>({...p,y:n-1-p.y})),transform(p=>({...p,x:n-1-p.x,y:n-1-p.y})),transform(p=>({...p,x:p.y,y:p.x})),transform(p=>({...p,x:n-1-p.y,y:p.x})),src,transform(p=>({...p,filled:!p.filled}))];
 const used=new Set([spotKey(correct)]);const wrong:Spot[][]=[];for(const candidate of candidates){const key=spotKey(candidate);if(!used.has(key)){used.add(key);wrong.push(candidate);}}if(wrong.length<4)throw new Error("Reflection uniqueness");
 return picture("Reflections",4,"Which diagram is the reflection of the entire grid in a vertical mirror?",grid(src,n),[correct,...wrong.slice(0,4)].map(v=>grid(v,n)),"A vertical mirror reverses every column while preserving each row and each mark's shading.");
}
function folding(k:number):Draft{
 const n=6+2*(k%3),half=n/2;
 const corners=Array.from({length:half*half},(_,i)=>({x:half+i%half,y:half+Math.floor(i/half),filled:true}));
 const pairs:Spot[][]=[]; for(let i=0;i<corners.length;i++)for(let j=i+1;j<corners.length;j++)pairs.push([corners[i],corners[j]]);
 const pairIndex=Math.floor(k/3)%pairs.length,punch=pairs[pairIndex];
 const mirrorX=(p:Spot)=>({...p,x:n-1-p.x}),mirrorY=(p:Spot)=>({...p,y:n-1-p.y});
 const horizontal=[...punch,...punch.map(mirrorX)];
 const correct=[...horizontal,...horizontal.map(mirrorY)];
 const unfold=(p:Spot[])=>[...p,...p.map(mirrorX),...p.map(mirrorY),...p.map(x=>mirrorX(mirrorY(x)))];
 const wrong=[horizontal,unfold(pairs[(pairIndex+1)%pairs.length]),unfold(pairs[(pairIndex+half)%pairs.length]),unfold(pairs[(pairIndex+half+1)%pairs.length])];
 return picture("Paper folding",5,"Fold the left half onto the right, then the top half onto the bottom. Punch at both marked positions through all four layers. Which pattern appears when unfolded?",grid(punch,n,true),[correct,...wrong].map(v=>grid(v,n)),"Every hole in the folded quarter has one counterpart reflected across each crease and one reflected across both: eight holes in total.");
}
const coords=[[0,1],[1,1],[2,1],[3,1],[1,0],[1,2]];
const opposites=[2,3,0,1,5,4];
function cube(k:number):Draft{
 const letters=shuffle(Array.from("ABCDEFGHJKLMNPQRSTUVWXYZ"),9817+k*313).slice(0,6);
 const target=k%6,marks:Mark[]=[];
 coords.forEach(([x,y],i)=>{marks.push({kind:"rect",x:x*52+1,y:y*52+1,w:50,h:50,fill:i===target?"#dbeafe":white,stroke:ink},{kind:"text",x:x*52+26,y:y*52+33,text:letters[i],size:21});});
 const correct=letters[opposites[target]];
 const d=one("Spatial reasoning","Cube nets",5,`The net folds into a cube. Which face is opposite face ${letters[target]}?`,correct,letters.filter((_,i)=>i!==target&&i!==opposites[target]),"Fold the four faces in a strip around the cube; the two side flaps form opposite ends. The face opposite "+letters[target]+" is "+correct+".");
 return {...d,art:{width:208,height:156,marks,description:"Cube net: four squares in a horizontal strip, one above and one below the second square. "+coords.map(([x,y],i)=>letters[i]+" at column "+(x+1)+" row "+(y+1)).join("; ")}};
}
export function spatial(s:number):Draft[]{
 const out:Draft[]=[];
 for(let j=0;j<20;j++){
  const k=s*4+Math.floor(j/6),family=j%6;
  out.push(family===0?matrix(k):family===1?alternating(k):family===2?analogy(k):family===3?reflection(k):family===4?folding(k):cube(k));
 }
 return out;
}
