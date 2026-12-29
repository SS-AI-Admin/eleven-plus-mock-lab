import {one,type Draft} from "./question-types.ts";
const analogies:[string,string,string[]][]=[
["Cartographer : map :: composer : ?","score",["instrument","concert","audience","studio"]],
["Chisel : sculptor :: trowel : ?","bricklayer",["carpenter","plumber","electrician","architect"]],
["Scarce : abundant :: timid : ?","bold",["quiet","careful","anxious","modest"]],
["Glacier : ice :: dune : ?","sand",["wind","desert","stone","hill"]],
["Odometer : distance :: thermometer : ?","temperature",["height","speed","pressure","time"]],
["Archive : documents :: reservoir : ?","water",["dam","pipe","rain","current"]],
["Amateur : professional :: novice : ?","expert",["teacher","pupil","helper","learner"]],
["Prologue : novel :: overture : ?","opera",["orchestra","instrument","poem","painting"]],
["Obsolete : modern :: rigid : ?","flexible",["fragile","solid","heavy","smooth"]],
["Friction : motion :: insulation : ?","heat transfer",["temperature","light","distance","weight"]],
["Telescope : distant object :: microscope : ?","tiny object",["bright object","heavy object","moving object","cold object"]],
["Epilogue : ending :: preface : ?","introduction",["summary","conclusion","index","chapter"]],
["Transparent : light :: permeable : ?","fluid",["colour","weight","sound","temperature"]],
["Dentist : teeth :: optician : ?","eyes",["ears","skin","bones","heart"]],
["Dismantle : assemble :: disperse : ?","gather",["divide","scatter","expand","release"]],
["Ornithologist : birds :: botanist : ?","plants",["rocks","insects","clouds","fish"]],
["Conductor : orchestra :: director : ?","film crew",["camera","theatre seats","ticket","score"]],
["Insufficient : adequate :: inaccurate : ?","correct",["detailed","similar","exactly measured","unusual"]],
["Harbour : ships :: hangar : ?","aircraft",["trains","passengers","bicycles","sails"]],
["Blueprint : building :: recipe : ?","meal",["cook","kitchen","ingredient","oven"]]
];
const analogyExplanations=[
"A cartographer creates maps; a composer creates musical scores.",
"A chisel is a tool used by a sculptor; a trowel is a tool used by a bricklayer.",
"Scarce and abundant are opposites, as are timid and bold.",
"A glacier is made of ice; a dune is made of sand.",
"An odometer measures distance; a thermometer measures temperature.",
"An archive stores documents; a reservoir stores water.",
"An amateur contrasts with a professional; a novice contrasts with an expert.",
"A prologue introduces a novel; an overture introduces an opera.",
"Obsolete contrasts with modern; rigid contrasts with flexible.",
"Friction resists motion; insulation resists heat transfer.",
"A telescope helps view distant objects; a microscope helps view tiny objects.",
"An epilogue follows the main story as an ending; a preface introduces a book.",
"Transparent material allows light through; permeable material allows a fluid through.",
"A dentist examines teeth; an optician works with eyes and vision.",
"Dismantle is the opposite of assemble; disperse is the opposite of gather.",
"An ornithologist studies birds; a botanist studies plants.",
"A conductor leads an orchestra; a director leads a film crew.",
"Insufficient contrasts with adequate; inaccurate contrasts with correct.",
"A harbour shelters ships; a hangar shelters aircraft.",
"A blueprint provides instructions for a building; a recipe provides instructions for a meal."
];
const classify:[string[],string[],string][]=[
[["cautious","prudent","wary"],["reckless","lavish"],"The three are careful or circumspect."],
[["scarce","rare","infrequent"],["abundant","constant"],"The three describe limited frequency or quantity."],
[["assemble","collect","gather"],["scatter","separate"],"The three describe bringing things together."],
[["opaque","cloudy","murky"],["clear","transparent"],"The first three reduce clarity or visibility."],
[["explain","clarify","elucidate"],["conceal","confuse"],"The three make something easier to understand."],
[["brief","concise","succinct"],["verbose","lengthy"],"The three describe economical expression."],
[["violin","cello","viola"],["flute","trumpet"],"The three are bowed string instruments."],
[["kilometre","centimetre","metre"],["litre","gram"],"The three are units of length."],
[["verify","confirm","corroborate"],["refute","contradict"],"The three support a claim's accuracy."],
[["generous","liberal","munificent"],["stingy","miserly"],"The three describe willingness to give."],
[["drowsy","sleepy","lethargic"],["alert","energetic"],"The three describe low alertness or energy."],
[["obsolete","outmoded","outdated"],["current","contemporary"],"The three describe things no longer current."],
[["triangle","hexagon","pentagon"],["sphere","cylinder"],"The three are polygons, not three-dimensional solids."],
[["angry","irate","furious"],["serene","tranquil"],"The three describe anger."],
[["riddle","puzzle","enigma"],["solution","explanation"],"The three describe something to be solved."],
[["compassion","empathy","sympathy"],["hostility","indifference"],"The three involve understanding or concern for others."],
[["swift","rapid","speedy"],["sluggish","leisurely"],"The three describe speed."],
[["porous","permeable","absorbent"],["waterproof","impermeable"],"The three allow material to enter or pass through."],
[["sapphire","ruby","emerald"],["granite","limestone"],"The three are gemstones."],
[["legitimate","lawful","permitted"],["illicit","forbidden"],"The three describe something allowed by rules or law."]
];
const links:[string,string,string[]][]=[
["RAIN ___ FALL","water",["coat","bow","drop","storm"]],
["NOTE ___ SHELF","book",["pad","case","page","line"]],
["FIRE ___ CUTTER","wood",["bell","man","fly","place"]],
["SUN ___ HOUSE","light",["day","beam","flower","set"]],
["SEA ___ LINE","shore",["weed","shell","bed","fish"]],
["HAND ___ CASE","book",["bag","shake","rail","bell"]],
["SNOW ___ ROOM","ball",["flake","storm","fall","drift"]],
["WALL ___ WEIGHT","paper",["clock","flower","board","nut"]],
["FOOT ___ ROOM","ball",["step","print","path","wear"]],
["BED ___ MATE","room",["time","spread","side","frame"]],
["HAIR ___ STROKE","brush",["cut","pin","line","dress"]],
["CROSS ___ SIDE","road",["word","bow","walk","bar"]],
["DOOR ___ TOWER","bell",["step","mat","frame","way"]],
["KEY ___ GAME","board",["hole","ring","stone","note"]],
["LAMP ___ CARD","post",["light","base","oil","wick"]],
["BUTTER ___ TRAP","fly",["milk","cup","bean","knife"]],
["TOOTH ___ STROKE","brush",["paste","pick","ache","fairy"]],
["EARTH ___ HOLE","worm",["quake","work","ling","ware"]],
["SAND ___ WALL","stone",["box","bar","pit","bag"]],
["WIND ___ POND","mill",["screen","pipe","fall","breaker"]]
];
const words=["BARK","FISH","MINT","LAMP","DUSK","POND","FERN","SILK","COAL","GLOW","HARP","VINE","FROG","WIND","PINE","BOLT","RUST","CLAY","MOTH","SAND"];
const alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const mod=(x:number,m:number)=>((x%m)+m)%m;
const shift=(w:string,n:number)=>[...w].map(c=>alphabet[mod(alphabet.indexOf(c)+n,26)]).join("");
const unique=(a:string,w:string[])=>{const out=[...new Set(w)].filter(x=>x!==a);for(let k=1;out.length<4;k++){const t=shift(a,k);if(t!==a&&!out.includes(t))out.push(t);}return out.slice(0,4);};
const V=(skill:string,d:3|4|5,q:string,a:string,w:string[],why:string)=>one("Verbal reasoning",skill,d,q,a,w,why);
export function verbal(s:number):Draft[]{
 const out:Draft[]=[];
 for(let j=0;j<2;j++){
 const k=s*2+j, a=analogies[k], c=classify[k], w=words[k], w2=words[(k+7)%20], delta=2+k%5;
 out.push(V("Analogy",4,a[0],a[1],a[2],analogyExplanations[k]));
 const e=shift(w2,delta);out.push(V("Letter code",4,`If ${w} is written as ${shift(w,delta)}, how is ${w2} written in the same code?`,e,unique(e,[shift(w2,-delta),shift(w2,delta-1),shift(w2,delta+1),[...e].reverse().join("")]),`Each letter moves ${delta} places forward, wrapping after Z.`));
 const code=(x:string)=>[...shift(x,delta)].reverse().join("");const e2=code(w2);out.push(V("Two-step code",5,`A code turns ${w} into ${code(w)} and ${words[(k+3)%20]} into ${code(words[(k+3)%20])}. What is the code for ${w2}?`,e2,unique(e2,[shift(w2,delta),[...shift(w2,-delta)].reverse().join(""),code(shift(w2,1)),[...w2].reverse().join("")]),"Shift each letter forward and reverse the order."));
 const at=(n:number)=>alphabet[mod(n,26)], first=k%8, second=25-k%8, d1=1+k%3,d2=2+(k+1)%3;
 const pairs=Array.from({length:5},(_,i)=>at(first+i*d1)+at(second-i*d2)),right=pairs[4];
 out.push(V("Letter pattern",4,`Complete the series: ${pairs.slice(0,4).join(", ")}, ___`,right,unique(right,[at(first+4*d1)+at(second-4*d2+1),at(first+4*d1-1)+at(second-4*d2),at(first+4)+at(second-4),pairs[3]]),`The first letter advances ${d1}; the second moves back ${d2} places.`));
 const start=3+k, inc=2+k%4, seq=[start];for(let i=0;i<4;i++)seq.push(seq.at(-1)!+(i%2===0?inc:inc*3));const n=seq[4]+inc;
 out.push(V("Alternating number pattern",4,`Find the missing number: ${seq.join(", ")}, ___`,String(n),[n+1,n+inc,n-inc,n+inc*3].map(String),`Alternate adding ${inc} and ${inc*3}.`));
 const groups=[`Z${at(k)}P`,`B${at(k+7)}M`,`T${at(k+13)}K`];
 out.push(V("Deduction",5,`All ${groups[0]} are ${groups[1]}. No ${groups[1]} are ${groups[2]}. Some ${groups[1]} exist. Which statement must be true?`,`No ${groups[0]} are ${groups[2]}.`,[`All ${groups[1]} are ${groups[0]}.`,`Some ${groups[2]} are ${groups[0]}.`,`At least one ${groups[0]} exists.`,`At least one ${groups[2]} exists.`],"Membership of the first group implies membership of the second, which excludes the third; existence of the first or third group is not stated."));
 out.push({q:"Select the TWO words that do not belong with the other three.",correct:c[1],wrong:c[0],domain:"Verbal reasoning",skill:"Two-answer classification",difficulty:4,why:c[2]});
 const link=links[k],correct=link[1].toLowerCase();
 out.push(V("Compound words",3,`Find the word that can follow the first word and precede the second: ${link[0]}`,correct,link[2].map(x=>x.toLowerCase()),`The two compounds or established phrases are ${link[0].split(" ")[0].toLowerCase()} ${correct} and ${correct} ${link[0].split(" ")[2].toLowerCase()}.`));
 const swap=(x:string)=>x[2]+x[0]+x[3]+x[1], x=swap(w2);
 out.push(V("Letter manipulation",5,`In a word game, ${w} becomes ${swap(w)} and ${words[(k+5)%20]} becomes ${swap(words[(k+5)%20])}. How does ${w2} change?`,x,unique(x,[[...w2].reverse().join(""),w2.slice(1)+w2[0],w2[1]+w2[0]+w2[3]+w2[2],w2[2]+w2[3]+w2[0]+w2[1]]),"Read original positions 3, 1, 4, 2 in that order."));
 const names=["Amy","Ben","Cleo","Dev","Eli","Faye","Gus","Hana","Ivo","Jin","Kai","Luz","Mia","Ned","Ola","Pia","Quin","Ria","Sam","Tess"],v=Array.from({length:5},(_,i)=>names[(k+i*3)%20]);
 out.push(V("Ordering",5,`Five runners finished with no ties. ${v[0]} finished ahead of ${v[1]} but behind ${v[2]}. ${v[3]} finished behind ${v[1]} and ${v[4]} finished ahead of ${v[2]}. Who was third?`,v[0],[v[1],v[2],v[3],v[4]],`The order is ${v[4]}, ${v[2]}, ${v[0]}, ${v[1]}, ${v[3]}.`));
 }
 return out;
}
