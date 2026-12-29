import {readings} from "./reading-bank.ts";
import {english} from "./english-bank.ts";
import {verbal} from "./verbal-bank.ts";
import {maths} from "./maths-bank.ts";
import {spatial} from "./spatial-bank.ts";
import {item,type Q} from "./question-types.ts";
export type {Q} from "./question-types.ts";
export type Mock={id:number;title:string;passageTitle:string;passage:string;questions:Q[]};
export const BANK_VERSION="2026-12-v2";
export const mocks:Mock[]=readings.map((r,s)=>({id:s+1,title:`Selection Practice Mock ${s+1}`,passageTitle:r.title,passage:r.text,questions:[...english(s),...verbal(s),...maths(s),...spatial(s)].map((d,i)=>item(d,s,i))}));
export type Profile="kendrick"|"bucks";
export type Section={label:string;indices:number[];seconds:number;breakAfter?:boolean};
const range=(from:number,to:number)=>Array.from({length:to-from},(_,i)=>from+i);
// Practice approximations, not purported actual test timings or question counts.
export function sections(profile:Profile):Section[]{
 if(profile==="bucks")return[
 {label:"Paper 1 • Verbal skills",indices:range(0,40),seconds:45*60,breakAfter:true},
 ...Array.from({length:4},(_,i)=>({label:`Paper 2 • Spatial section ${i+1}`,indices:range(60+i*5,65+i*5),seconds:5*60})),
 {label:"Paper 2 • Mathematics",indices:range(40,60),seconds:25*60}
 ];
 return [{label:"Paper 1 • English and verbal reasoning",indices:range(0,40),seconds:45*60,breakAfter:true},{label:"Paper 2 • Mathematics and spatial reasoning",indices:range(40,80),seconds:45*60}];
}
