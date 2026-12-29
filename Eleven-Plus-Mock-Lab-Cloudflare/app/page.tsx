"use client";
import {useEffect,useState} from "react";
import {mocks,sections,BANK_VERSION,type Profile} from "./mock-data";
import {domains,isCorrect,type Q} from "./question-types";
import {PuzzleArt} from "./puzzle-art";
type Attempt={answers:Record<number,number[]>;flags:number[];section:number;cursor:number;deadline:number|null;status:"running"|"transition"|"complete";startedAt:number;finishedAt?:number};
type Saved={candidate:string;profile:Profile;attempts:Record<string,Attempt>};
const STORAGE="mocklab-"+BANK_VERSION;
const empty:Saved={candidate:"",profile:"kendrick",attempts:{}};
const keyFor=(profile:Profile,id:number)=>profile+":"+id;
const time=(n:number)=>`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`;
const score=(questions:Q[],attempt:Attempt)=>questions.filter((q,i)=>isCorrect(q,attempt.answers[i])).length;
const difficultyNames=["","Foundation","Intermediate","Standard","Advanced","Challenge"];
function answerLabel(q:Q,i:number){return q.optionArt?"Option "+"ABCDE"[i]:q.o[i];}
function load():Saved {
 try{const value=JSON.parse(localStorage.getItem(STORAGE)??"null");if(value&&typeof value.candidate==="string"&&["kendrick","bucks"].includes(value.profile)&&value.attempts&&typeof value.attempts==="object")return value as Saved;}catch{}
 return empty;
}
function remaining(deadline:number|null){return deadline===null?0:Math.max(0,Math.ceil((deadline-Date.now())/1000));}
export default function Home(){
 const [saved,setSaved]=useState<Saved>(empty),[ready,setReady]=useState(false),[active,setActive]=useState<number|null>(null),[seconds,setSeconds]=useState(0),[review,setReview]=useState(false);
 useEffect(()=>{setSaved(load());setReady(true);},[]);
 useEffect(()=>{if(ready){try{localStorage.setItem(STORAGE,JSON.stringify(saved));}catch{}}},[saved,ready]);
 const profile=saved.profile, plan=sections(profile),mock=active===null?null:mocks[active-1],attemptKey=active===null?"":keyFor(profile,active),attempt=saved.attempts[attemptKey];
 const replace=(fn:(a:Attempt)=>Attempt)=>setSaved(prev=>{const a=prev.attempts[attemptKey];return a?{...prev,attempts:{...prev.attempts,[attemptKey]:fn(a)}}:prev;});
 const finish=(key:string,s:number)=>setSaved(prev=>{const a=prev.attempts[key];if(!a||a.status!=="running"||a.section!==s)return prev;const done=s===sections(prev.profile).length-1;return {...prev,attempts:{...prev.attempts,[key]:{...a,status:done?"complete":"transition",section:done?s:s+1,cursor:0,deadline:null,finishedAt:done?Date.now():undefined}}};});
 useEffect(()=>{
  if(!attempt||attempt.status!=="running"||active===null)return;
  const key=attemptKey,s=attempt.section,deadline=attempt.deadline;
  const tick=()=>{const left=remaining(deadline);setSeconds(left);if(left===0)finish(key,s);};
  tick();const timer=setInterval(tick,250);return()=>clearInterval(timer);
 // finish only writes when the same key and section are still running.
 // eslint-disable-next-line react-hooks/exhaustive-deps
 },[active,attemptKey,attempt?.status,attempt?.section,attempt?.deadline]);
 function begin(id:number,fresh=false){
  const k=keyFor(profile,id);
  if(fresh||!saved.attempts[k]){
   const now=Date.now(),deadline=now+plan[0].seconds*1000;
   setSaved(prev=>({...prev,attempts:{...prev.attempts,[k]:{answers:{},flags:[],section:0,cursor:0,deadline,status:"running",startedAt:now}}}));setSeconds(plan[0].seconds);
  }else setSeconds(remaining(saved.attempts[k].deadline));
  setActive(id);setReview(false);window.scrollTo(0,0);
 }
 function nextSection(){
  if(!attempt||attempt.status!=="transition")return;
  const seconds=plan[attempt.section].seconds;const deadline=Date.now()+seconds*1000;
  replace(a=>({...a,deadline,status:"running",cursor:0}));setSeconds(seconds);window.scrollTo(0,0);
 }
 function home(){setActive(null);setReview(false);window.scrollTo(0,0);}
 if(!mock||!attempt)return <main className="shell welcome">
  <header className="topbar"><div className="brand"><span className="brandmark">11+</span><span>Mock Lab</span></div><span className="tag">INDEPENDENT GL-STYLE PRACTICE</span></header>
  <section className="hero"><div><p className="eyebrow">10 ORIGINAL MOCKS · 800 QUESTION INSTANCES</p><h1>Practise for <em>selection.</em></h1><p className="lede">Extended reading, advanced reasoning, multi-step maths and graphical puzzles. Ten separate question sets with timed papers and worked explanations.</p>
   <div className="candidate"><label htmlFor="candidate">Candidate name (optional)</label><input id="candidate" value={saved.candidate} onChange={e=>setSaved(s=>({...s,candidate:e.target.value}))} placeholder="Enter name"/></div>
   <div className="candidate profile"><label htmlFor="profile">Practice format</label><select id="profile" value={profile} onChange={e=>setSaved(s=>({...s,profile:e.target.value as Profile}))}><option value="kendrick">Kendrick-style practice</option><option value="bucks">Buckinghamshire-style practice</option></select></div>
   <p className="formatNote">These are independent practice timings and questions, not the official exam. No raw score is equivalent to an admissions score.</p>
  </div><aside className="examCard"><div className="cardHead"><span>FULL PROGRAMME</span><b>15 hours</b></div><h2>Ten distinct practice sets</h2><div className="paperLine"><span>01</span><div><b>English and verbal reasoning</b><small>40 questions · 45 minutes</small></div></div>
  <div className="paperLine"><span>02</span><div><b>Mathematics and spatial reasoning</b><small>{profile==="bucks"?"4 × 5-minute visual sections + 25 minutes maths":"40 questions · 45 minutes"}</small></div></div><p>Answers are locked when a timed section finishes. Each format maintains separate attempt records, but both formats use the same question bank.</p></aside></section>
  <section className="mockGrid">{mocks.map(m=>{const a=saved.attempts[keyFor(profile,m.id)],n=a?m.questions.filter((q,i)=>a.answers[i]?.length===q.a.length).length:0;return <article key={m.id}><span>MOCK {String(m.id).padStart(2,"0")}</span><h2>{m.passageTitle}</h2><p>80 questions · {a?.status==="complete"?`Score ${score(m.questions,a)}/80`:`${n}/80 answered`}</p><div className="bar"><i style={{width:`${n/80*100}%`}}/></div><button className="primary" disabled={!ready} onClick={()=>begin(m.id)}>{!a?"Start mock":a.status==="complete"?"View results":"Resume mock"} →</button>{a&&<button className="textBtn" onClick={()=>{if(confirm("Start a fresh attempt? Previous answers and results for this mock and format will be replaced."))begin(m.id,true);}}>Retake</button>}</article>;})}</section>
  <footer className="disclaimer">Independent original practice. Not affiliated with or endorsed by Kendrick School, Buckinghamshire Grammar Schools or GL Assessment. Raw scores and estimated levels are not standardised admission results.</footer></main>;
 if(attempt.status==="transition"){const previous=plan[attempt.section-1],breakNow=previous?.breakAfter;return <main className="shell centrePage"><div className="breakIcon">✓</div><p className="eyebrow">MOCK {mock.id} · SECTION COMPLETE</p><h1>{breakNow?"Take a short break.":"Next timed section."}</h1><p className="lede compact">{breakNow?"Rest for 10–15 minutes before proceeding. ":""}Your answers in completed sections are locked. Next: {plan[attempt.section].label} ({plan[attempt.section].seconds/60} minutes).</p><button className="primary" onClick={nextSection}>Start next section →</button><button className="textBtn" onClick={home}>Return to library</button></main>;}
 if(attempt.status==="complete"){
  const total=score(mock.questions,attempt), stats=domains.map(domain=>{const items=mock.questions.map((q,i)=>({q,i})).filter(x=>x.q.domain===domain);const correct=items.filter(x=>isCorrect(x.q,attempt.answers[x.i])).length;return{domain,correct,total:items.length};});
  const levels=[2,3,4,5].map(d=>{const questions=mock.questions.map((q,i)=>({q,i})).filter(x=>x.q.difficulty===d);return{d,score:questions.filter(x=>isCorrect(x.q,attempt.answers[x.i])).length,total:questions.length};});
  return <main className="shell results"><header className="topbar"><div className="brand"><span className="brandmark">11+</span><span>Mock {mock.id} results</span></div><button className="textBtn" onClick={()=>window.print()}>Print</button></header>
  <section className="resultHero"><div><p className="eyebrow">{saved.candidate||"CANDIDATE"}</p><h1>{total}<span>/80</span></h1><p>Raw practice result. Review missed questions and try an unseen mock before interpreting progress.</p></div><div className="ring" style={{"--score":`${total/80*360}deg`} as React.CSSProperties}><div><b>{Math.round(total/80*100)}%</b><span>raw score</span></div></div></section>
  <section className="domainGrid">{stats.map(s=><article key={s.domain}><div><span>{s.domain}</span><b>{s.correct}/{s.total}</b></div><div className="bar"><i style={{width:`${s.correct/s.total*100}%`}}/></div><small>{Math.round(s.correct/s.total*100)}% accuracy</small></article>)}</section>
  <section className="levelResults"><h2>Performance by estimated difficulty</h2>{levels.filter(l=>l.total).map(l=><div key={l.d}><span>{difficultyNames[l.d]}</span><div className="bar"><i style={{width:`${l.score/l.total*100}%`}}/></div><b>{l.score}/{l.total}</b></div>)}<p>Difficulty bands are editorial estimates, not empirically standardised.</p></section>
  <section className="resultActions"><button className="secondary" onClick={()=>setReview(v=>!v)}>{review?"Hide review":"Review every answer"}</button><button className="textBtn" onClick={home}>Back to mock library</button></section>
  {review&&<section className="review"><h2>Answer review</h2><details><summary>Read the comprehension passage again</summary><h3>{mock.passageTitle}</h3><p className="reviewPassage">{mock.passage}</p></details>{mock.questions.map((q,i)=>{const a=attempt.answers[i]??[],ok=isCorrect(q,a);return <article key={q.id} className={ok?"ok":"wrong"}><div className="reviewNo">{i+1}</div><div><span className="skill">{q.domain} · {q.skill} · {difficultyNames[q.difficulty]}</span><h3>{q.q}</h3>{q.art&&<PuzzleArt art={q.art}/>}<p>Your answer: <b>{a.length?a.map(j=>answerLabel(q,j)).join(", "):"Not answered"}</b></p>{q.optionArt&&a.map(j=><PuzzleArt key={"answer"+j} art={q.optionArt![j]} compact/>)}{!ok&&<><p>Correct: <b>{q.a.map(j=>answerLabel(q,j)).join(", ")}</b></p>{q.optionArt&&q.a.map(j=><PuzzleArt key={"correct"+j} art={q.optionArt![j]} compact/>)}</>}<small>{q.why}</small></div></article>;})}</section>}
  <p className="resultNote">Practice scores are neither age-standardised nor equivalent to admission scores. Retaking a memorised question set does not measure unseen reasoning ability.</p></main>;
 }
 const section=plan[attempt.section],current=section.indices[attempt.cursor],q=mock.questions[current],selected=attempt.answers[current]??[],answered=section.indices.filter(i=>attempt.answers[i]?.length===mock.questions[i].a.length).length,locked=remaining(attempt.deadline)===0;
 function choose(i:number){if(locked||!q)return;replace(a=>{
  if(a.status!=="running"||a.deadline===null||Date.now()>=a.deadline)return a;const old=a.answers[current]??[];
  const next=q.a.length===1?[i]:old.includes(i)?old.filter(v=>v!==i):old.length<q.a.length?[...old,i]:old;
  return {...a,answers:{...a.answers,[current]:next}};
 });}
 const navigate=(idx:number)=>{if(!locked)replace(a=>({...a,cursor:idx}));};
 return <main className="exam"><header className="examHeader"><div className="brand"><span className="brandmark">11+</span><span>Mock {mock.id} · {section.label}</span></div><div className={`timer ${seconds<300?"urgent":""}`}><span>TIME LEFT</span><b>{time(seconds)}</b></div><button className="submit" onClick={()=>{if(confirm("Submit this section? Answers will be locked."))finish(attemptKey,attempt.section);}}>Submit section</button></header>
 <div className="progress"><i style={{width:`${(attempt.cursor+1)/section.indices.length*100}%`}}/></div>
 <div className={`examBody ${q.reading?"withPassage":""}`}>
 {q.reading&&<aside className="passage"><span>READING PASSAGE</span><h2>{mock.passageTitle}</h2><p>{mock.passage}</p></aside>}
 <section className="questionPane"><div className="qMeta"><span>{q.domain} · {q.skill}</span><button className={attempt.flags.includes(current)?"flagged":""} onClick={()=>replace(a=>({...a,flags:a.flags.includes(current)?a.flags.filter(i=>i!==current):[...a.flags,current]}))}>⚑ Flag</button></div>
 <p className="qCount">QUESTION {attempt.cursor+1} OF {section.indices.length}</p><h1>{q.q}</h1>{q.art&&<div className="promptArt"><PuzzleArt art={q.art}/></div>}
 {q.a.length>1&&<p className="selectionNote">Select exactly {q.a.length} answers. Both must be correct to earn the mark.</p>}
 <div className={`options ${q.optionArt?"visualOptions":""}`}>{q.o.map((o,i)=><button key={i} type="button" aria-pressed={selected.includes(i)} disabled={locked} className={selected.includes(i)?"selected":""} onClick={()=>choose(i)}><span>{"ABCDE"[i]}</span>{q.optionArt?<PuzzleArt art={q.optionArt[i]} compact/>:<b>{o}</b>}</button>)}</div>
 <div className="navBtns"><button disabled={!attempt.cursor||locked} onClick={()=>navigate(attempt.cursor-1)}>← Previous</button><button className="next" disabled={attempt.cursor===section.indices.length-1||locked} onClick={()=>navigate(attempt.cursor+1)}>Next →</button></div></section>
 <aside className="navigator"><div><b>{answered}</b><span>answered</span></div><div className="qGrid">{section.indices.map((i,j)=><button key={i} onClick={()=>navigate(j)} className={`${attempt.cursor===j?"current":""} ${attempt.answers[i]?.length===mock.questions[i].a.length?"done":""} ${attempt.flags.includes(i)?"flag":""}`}>{j+1}</button>)}</div><button className="textBtn" onClick={home}>Library (timer continues)</button></aside></div></main>;
}
