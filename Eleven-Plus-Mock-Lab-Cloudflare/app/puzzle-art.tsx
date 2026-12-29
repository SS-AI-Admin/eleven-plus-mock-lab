import type {Art} from "./question-types.ts";
export function PuzzleArt({art,compact=false}:{art:Art;compact?:boolean}){
 return <svg className={compact?"puzzleArt compactArt":"puzzleArt"} viewBox={`-2 -2 ${art.width+4} ${art.height+4}`} role="img" aria-label={art.description} style={{aspectRatio:`${art.width+4} / ${art.height+4}`}}>
  {art.marks.map((m,i)=>{
   switch(m.kind){
    case "rect":return <rect key={i} x={m.x} y={m.y} width={m.w} height={m.h} fill={m.fill??"none"} stroke={m.stroke??"#172b40"} strokeWidth="1.4"/>;
    case "circle":return <circle key={i} cx={m.cx} cy={m.cy} r={m.r} fill={m.fill??"none"} stroke={m.stroke??"#172b40"} strokeWidth="1.5"/>;
    case "line":return <line key={i} x1={m.x1} y1={m.y1} x2={m.x2} y2={m.y2} stroke={m.stroke??"#172b40"} strokeWidth={m.dash?2:1.2} strokeDasharray={m.dash?"5 4":undefined}/>;
    case "polygon":return <polygon key={i} points={m.points} fill={m.fill??"none"} stroke={m.stroke??"#172b40"} strokeWidth="1.8" strokeLinejoin="round" transform={m.rotate?`rotate(${m.rotate} ${m.cx??0} ${m.cy??0})`:undefined}/>;
    case "text":return <text key={i} x={m.x} y={m.y} fontSize={m.size??14} textAnchor="middle" fill="#172b40" fontWeight="700">{m.text}</text>;
   }
  })}
 </svg>;
}
