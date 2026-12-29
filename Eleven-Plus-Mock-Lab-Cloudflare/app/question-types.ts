export const domains = ["English","Verbal reasoning","Mathematics","Spatial reasoning"] as const;
export type Domain = typeof domains[number];
export type Difficulty = 1|2|3|4|5;
export type Mark =
 | {kind:"line";x1:number;y1:number;x2:number;y2:number;dash?:boolean;stroke?:string}
 | {kind:"rect";x:number;y:number;w:number;h:number;fill?:string;stroke?:string}
 | {kind:"circle";cx:number;cy:number;r:number;fill?:string;stroke?:string}
 | {kind:"polygon";points:string;fill?:string;stroke?:string;rotate?:number;cx?:number;cy?:number}
 | {kind:"text";x:number;y:number;text:string;size?:number};
export type Art={width:number;height:number;marks:Mark[];description:string};
export type Q={id:string;q:string;o:string[];a:number[];domain:Domain;skill:string;why:string;difficulty:Difficulty;art?:Art;optionArt?:Art[];reading?:boolean};
export type Draft={q:string;correct:string[];wrong:string[];domain:Domain;skill:string;why:string;difficulty:Difficulty;art?:Art;optionArt?:Art[];reading?:boolean};
export function shuffle<T>(values:readonly T[],seed:number):T[]{
 const result=[...values];let state=seed>>>0;
 for(let i=result.length-1;i>0;i--){state=(Math.imul(state,1664525)+1013904223)>>>0;const j=state%(i+1);[result[i],result[j]]=[result[j],result[i]];}
 return result;
}
export function item(d:Draft,mock:number,index:number):Q {
 if(d.correct.length+d.wrong.length!==5||new Set([...d.correct,...d.wrong]).size!==5)throw new Error("Invalid choices: "+d.q);
 const seed=1009*(mock+1)+97*(index+1), order=shuffle([0,1,2,3,4], 137*(mock+1)+49*Math.floor(index/5)+17);
 const targets=d.correct.length===1?[order[index%5]]:shuffle([0,1,2,3,4],seed).slice(0,d.correct.length).sort((a,b)=>a-b);
 const wrongs=shuffle(d.wrong.map((_,i)=>i+d.correct.length),seed+11), orig=[...d.correct,...d.wrong];let ci=0,wi=0;
 const arranged=Array.from({length:5},(_,i)=>targets.includes(i)?ci++:wrongs[wi++]);
 return {id:"m"+(mock+1)+"-q"+(index+1),q:d.q,o:arranged.map(i=>orig[i]),a:targets,domain:d.domain,skill:d.skill,why:d.why,difficulty:d.difficulty,reading:d.reading,art:d.art,optionArt:d.optionArt ? arranged.map(i=>d.optionArt![i]):undefined};
}
export function isCorrect(q:Q,answer:number[]|undefined){return !!answer&&answer.length===q.a.length&&q.a.every(i=>answer.includes(i));}
export function one(domain:Domain,skill:string,difficulty:Difficulty,q:string,correct:string,wrong:string[],why:string):Draft{
 return {domain,skill,difficulty,q,correct:[correct],wrong,why};
}
